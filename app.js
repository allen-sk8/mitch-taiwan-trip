(() => {
  const STORAGE_KEY = "mitch_taiwan_trip_v1";
  // Apps Script web app that appends Mitch's picks to a Google Sheet ("" = off).
  const RESULT_URL = "https://script.google.com/macros/s/AKfycbxODddOpQaJuLEc1pk7mKojAwuyT3d-m5To2fHeWFn6MxbRfq7H3tynoo9GTKzCty_E/exec";
  const SENT_KEY = STORAGE_KEY + "_sent";
  let sendingSig = null;

  const state = {
    lang: "en",
    filter: "all",
    decisions: {}, // { [cardId]: "like" | "super" | "nope" }
    history: [],   // [{ id, prev }]
    activeDetailId: null,
  };

  // DOM refs
  const cardStack = document.getElementById("cardStack");
  const emptyState = document.getElementById("emptyState");
  const actionDock = document.getElementById("actionDock");
  const progressCount = document.getElementById("progressCount");
  const progressFill = document.getElementById("progressFill");
  const matchCountBadge = document.getElementById("matchCountBadge");
  const filterPills = document.getElementById("filterPills");
  const langToggle = document.getElementById("langToggle");

  const btnUndo = document.getElementById("btnUndo");
  const btnNope = document.getElementById("btnNope");
  const btnSuper = document.getElementById("btnSuper");
  const btnLike = document.getElementById("btnLike");
  const btnInfo = document.getElementById("btnInfo");

  const openMatchesBtn = document.getElementById("openMatchesBtn");
  const viewSummaryBtn = document.getElementById("viewSummaryBtn");
  const resetDeckBtn = document.getElementById("resetDeckBtn");

  // Modals
  const detailModal = document.getElementById("detailModal");
  const closeDetailBtn = document.getElementById("closeDetailBtn");
  const detailNopeBtn = document.getElementById("detailNopeBtn");
  const detailSuperBtn = document.getElementById("detailSuperBtn");
  const detailLikeBtn = document.getElementById("detailLikeBtn");

  const matchesModal = document.getElementById("matchesModal");
  const closeMatchesBtn = document.getElementById("closeMatchesBtn");
  const summaryContent = document.getElementById("summaryContent");
  const copySummaryBtn = document.getElementById("copySummaryBtn");
  const downloadSummaryBtn = document.getElementById("downloadSummaryBtn");
  const toastEl = document.getElementById("toast");

  let toastTimer = null;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.lang) state.lang = parsed.lang;
        if (parsed.decisions) state.decisions = parsed.decisions;
        if (Array.isArray(parsed.history)) state.history = parsed.history;
      }
    } catch (_) {
      // ignore storage errors
    }
  }

  function saveState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          lang: state.lang,
          decisions: state.decisions,
          history: state.history,
        })
      );
    } catch (_) {
      // ignore storage errors
    }
  }

  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;
  }

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.add("hidden"), 2400);
  }

  // Sends the current picks once per distinct combination.
  async function sendPicks() {
    if (!RESULT_URL) return;
    const pick = (d) =>
      CARDS.filter((c) => state.decisions[c.id] === d).map((c) => `${c.en.title} (${c.zh.title})`);
    const data = { must: pick("super"), liked: pick("like"), skipped: pick("nope"), lang: state.lang };
    if (!data.must.length && !data.liked.length && !data.skipped.length) return;

    const sig = JSON.stringify([data.must, data.liked, data.skipped].map((l) => l.join("|")));
    let lastSent = null;
    try {
      lastSent = localStorage.getItem(SENT_KEY);
    } catch (_) {
      // ignore storage errors
    }
    if (sig === sendingSig) return;
    if (sig === lastSent) return setSendStatus("sentOk");

    sendingSig = sig;
    setSendStatus("sending");
    try {
      // A plain string body keeps this a "simple" request, which Apps Script accepts cross-origin.
      const res = await fetch(RESULT_URL, { method: "POST", body: JSON.stringify(data), keepalive: true });
      if (!(await res.json()).ok) throw new Error("rejected");
      try {
        localStorage.setItem(SENT_KEY, sig);
      } catch (_) {
        // ignore storage errors
      }
      setSendStatus("sentOk");
    } catch (_) {
      setSendStatus("sendFail");
    } finally {
      sendingSig = null;
    }
  }

  function setSendStatus(key) {
    const el = document.getElementById("sendStatus");
    el.setAttribute("data-i18n", key);
    el.textContent = t(key);
  }

  function getFilteredCards() {
    return CARDS.filter((c) => {
      if (state.filter === "all") return true;
      if (state.filter === "veg") return c.isVeg;
      return c.region === state.filter;
    });
  }

  function getRemainingCards() {
    return getFilteredCards().filter((c) => !state.decisions[c.id]);
  }

  function applyI18n() {
    document.documentElement.lang = state.lang === "zh" ? "zh-Hant" : "en";
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      el.textContent = t(key === "summarySub" && RESULT_URL ? "summarySubAuto" : key);
    });
    langToggle.querySelector(".lang-label").textContent =
      state.lang === "en" ? "EN / 繁中" : "繁中 / EN";
  }

  function updateStats() {
    const filtered = getFilteredCards();
    const total = filtered.length;
    const swiped = filtered.filter((c) => Boolean(state.decisions[c.id])).length;
    progressCount.textContent = `${swiped} / ${total}`;
    progressFill.style.width = total ? `${Math.round((swiped / total) * 100)}%` : "0%";

    const matchTotal = CARDS.filter(
      (c) => state.decisions[c.id] === "like" || state.decisions[c.id] === "super"
    ).length;
    matchCountBadge.textContent = String(matchTotal);
    btnUndo.disabled = state.history.length === 0;
    btnUndo.style.opacity = state.history.length === 0 ? "0.4" : "1";
  }

  function createCardElement(card, depth) {
    const copy = card[state.lang];
    const el = document.createElement("article");
    el.className = `swipe-card${card.isConcert ? " is-concert" : ""}`;
    el.dataset.id = card.id;
    el.dataset.depth = String(Math.min(depth, 3));
    el.style.zIndex = String(100 - depth);

    const vegBadge = card.isVeg
      ? `<span class="tag-pill tag-veg">${state.lang === "zh" ? "蛋奶素 / 蔬食" : "VEGETARIAN"}</span>`
      : "";
    const concertBadge = card.isConcert
      ? `<span class="tag-pill tag-concert">MAY 2, 2027</span>`
      : "";

    el.innerHTML = `
      <img class="card-img" src="${card.image}" alt="${copy.title}" draggable="false" />
      <div class="card-scrim"></div>
      <div class="swipe-stamp stamp-like">${t("stampLike")}</div>
      <div class="swipe-stamp stamp-nope">${t("stampNope")}</div>
      <div class="swipe-stamp stamp-super">${t("stampSuper")}</div>
      <div class="card-top-badges">
        <div class="badge-group">
          <span class="tag-pill">${copy.regionLabel}</span>
          ${vegBadge}
          ${concertBadge}
        </div>
        <button class="card-info-btn" type="button">${t("moreInfo")}</button>
      </div>
      <div class="card-content">
        <span class="card-kicker">${copy.kicker}</span>
        <h2 class="card-title">${copy.title}</h2>
        <p class="card-summary">${copy.summary}</p>
        <div class="card-meta-row">
          <span class="mini-chip">${copy.drive}</span>
          <span class="mini-chip">${copy.bestTime}</span>
        </div>
      </div>
    `;

    el.querySelector(".card-info-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      openDetail(card.id);
    });

    if (depth === 0) {
      attachSwipeHandlers(el, card.id);
    }

    return el;
  }

  function renderStack() {
    const remaining = getRemainingCards();
    cardStack.innerHTML = "";

    if (remaining.length === 0) {
      cardStack.classList.add("hidden");
      actionDock.classList.add("hidden");
      emptyState.classList.remove("hidden");
    } else {
      cardStack.classList.remove("hidden");
      actionDock.classList.remove("hidden");
      emptyState.classList.add("hidden");

      const visible = remaining.slice(0, 4);
      // Render back-to-front so top card is last in DOM if needed, though z-index handles it
      visible.forEach((card, idx) => {
        cardStack.appendChild(createCardElement(card, idx));
      });
    }

    updateStats();
    if (CARDS.every((c) => state.decisions[c.id])) sendPicks();
  }

  function attachSwipeHandlers(cardEl, cardId) {
    let startX = 0;
    let startY = 0;
    let dx = 0;
    let dy = 0;
    let isDragging = false;
    let moved = false;

    const stampLike = cardEl.querySelector(".stamp-like");
    const stampNope = cardEl.querySelector(".stamp-nope");
    const stampSuper = cardEl.querySelector(".stamp-super");

    function onPointerDown(e) {
      if (e.target.closest(".card-info-btn")) return;
      isDragging = true;
      moved = false;
      startX = e.clientX;
      startY = e.clientY;
      dx = 0;
      dy = 0;
      cardEl.classList.add("dragging");
      cardEl.setPointerCapture(e.pointerId);
    }

    function onPointerMove(e) {
      if (!isDragging) return;
      dx = e.clientX - startX;
      dy = e.clientY - startY;
      if (Math.abs(dx) > 5 || Math.abs(dy) > 5) moved = true;

      const rot = dx * 0.055;
      cardEl.style.transform = `translate(${dx}px, ${dy}px) rotate(${rot}deg)`;

      const likeOpacity = Math.max(0, Math.min(1, (dx - 25) / 95));
      const nopeOpacity = Math.max(0, Math.min(1, (-dx - 25) / 95));
      const superOpacity = Math.max(0, Math.min(1, (-dy - 40) / 90)) * (Math.abs(dx) < 80 ? 1 : 0);

      stampLike.style.opacity = String(likeOpacity);
      stampNope.style.opacity = String(nopeOpacity);
      stampSuper.style.opacity = String(superOpacity);
    }

    function onPointerUp(e) {
      if (!isDragging) return;
      isDragging = false;
      cardEl.classList.remove("dragging");
      if (cardEl.hasPointerCapture(e.pointerId)) {
        cardEl.releasePointerCapture(e.pointerId);
      }

      if (!moved) {
        // Tap on card opens details
        cardEl.style.transform = "";
        openDetail(cardId);
        return;
      }

      if (dx > 110) {
        commitSwipe(cardEl, cardId, "like");
      } else if (dx < -110) {
        commitSwipe(cardEl, cardId, "nope");
      } else if (dy < -115 && Math.abs(dx) < 95) {
        commitSwipe(cardEl, cardId, "super");
      } else {
        cardEl.style.transform = "";
        stampLike.style.opacity = "0";
        stampNope.style.opacity = "0";
        stampSuper.style.opacity = "0";
      }
    }

    cardEl.addEventListener("pointerdown", onPointerDown);
    cardEl.addEventListener("pointermove", onPointerMove);
    cardEl.addEventListener("pointerup", onPointerUp);
    cardEl.addEventListener("pointercancel", onPointerUp);
  }

  function commitSwipe(cardEl, cardId, decision) {
    const prev = state.decisions[cardId] || null;
    state.decisions[cardId] = decision;
    state.history.push({ id: cardId, prev });
    saveState();

    if (cardEl) {
      const stamp = cardEl.querySelector(
        decision === "like" ? ".stamp-like" : decision === "nope" ? ".stamp-nope" : ".stamp-super"
      );
      if (stamp) stamp.style.opacity = "1";

      let tx = 0;
      let ty = 0;
      let rot = 0;
      if (decision === "like") {
        tx = 560;
        ty = 40;
        rot = 22;
      } else if (decision === "nope") {
        tx = -560;
        ty = 40;
        rot = -22;
      } else {
        tx = 0;
        ty = -600;
        rot = 0;
      }
      cardEl.style.transform = `translate(${tx}px, ${ty}px) rotate(${rot}deg)`;
      cardEl.style.opacity = "0";

      setTimeout(() => {
        renderStack();
      }, 220);
    } else {
      renderStack();
    }
  }

  function triggerTopSwipe(decision) {
    const topCard = cardStack.querySelector('.swipe-card[data-depth="0"]');
    if (!topCard) return;
    commitSwipe(topCard, topCard.dataset.id, decision);
  }

  function undoLastSwipe() {
    if (state.history.length === 0) return;
    const last = state.history.pop();
    if (last.prev) {
      state.decisions[last.id] = last.prev;
    } else {
      delete state.decisions[last.id];
    }
    saveState();
    renderStack();
    showToast(t("undoneToast"));
  }

  function openDetail(cardId) {
    const card = CARDS.find((c) => c.id === cardId);
    if (!card) return;
    state.activeDetailId = cardId;
    const copy = card[state.lang];

    document.getElementById("detailImg").src = card.image;
    document.getElementById("detailRegionBadge").textContent = copy.regionLabel;
    document.getElementById("detailTitle").textContent = copy.title;
    document.getElementById("detailSub").textContent = copy.kicker;
    document.getElementById("detailDrive").textContent = copy.drive;
    document.getElementById("detailTime").textContent = copy.bestTime;
    document.getElementById("detailDesc").textContent = copy.desc;
    document.getElementById("detailVeg").textContent = copy.veg;
    document.getElementById("detailTip").textContent = copy.tip;

    detailModal.classList.remove("hidden");
  }

  function closeDetail() {
    detailModal.classList.add("hidden");
    state.activeDetailId = null;
  }

  function renderSummary() {
    const mustCards = CARDS.filter((c) => state.decisions[c.id] === "super");
    const likeCards = CARDS.filter((c) => state.decisions[c.id] === "like");
    const skipCards = CARDS.filter((c) => state.decisions[c.id] === "nope");

    document.getElementById("statSuperCount").textContent = String(mustCards.length);
    document.getElementById("statLikeCount").textContent = String(likeCards.length);
    document.getElementById("statSkipCount").textContent = String(skipCards.length);

    function renderGroup(title, items) {
      if (items.length === 0) {
        return `<div><div class="summary-group-title">${title}</div><p style="font-size:0.82rem;color:var(--text-muted)">${t("emptyGroup")}</p></div>`;
      }
      const rows = items
        .map((c) => {
          const copy = c[state.lang];
          return `
            <div class="summary-item">
              <img src="${c.image}" alt="${copy.title}" loading="lazy" decoding="async" />
              <div class="summary-item-info">
                <h4>${copy.title}</h4>
                <p>${copy.regionLabel} · ${copy.kicker}</p>
              </div>
              <button class="restore-btn" data-restore-id="${c.id}">${t("restore")}</button>
            </div>
          `;
        })
        .join("");
      return `<div><div class="summary-group-title">${title}</div><div class="summary-list">${rows}</div></div>`;
    }

    summaryContent.innerHTML =
      renderGroup(t("mustGroup"), mustCards) +
      renderGroup(t("likeGroup"), likeCards) +
      renderGroup(t("skipGroup"), skipCards);

    summaryContent.querySelectorAll("[data-restore-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-restore-id");
        delete state.decisions[id];
        saveState();
        renderSummary();
        renderStack();
      });
    });
  }

  function buildExportText() {
    const mustCards = CARDS.filter((c) => state.decisions[c.id] === "super");
    const likeCards = CARDS.filter((c) => state.decisions[c.id] === "like");
    const lines = [
      "MITCH'S TAIWAN ROAD TRIP WISHLIST (APR-MAY 2027)",
      "Route: Taipei/Taoyuan -> Central Taiwan -> Kaohsiung (May 2 Concert)",
      "Diet: Vegetarian (Lacto-Ovo)",
      "",
      `[MUST-DO] (${mustCards.length}):`,
      ...(mustCards.length
        ? mustCards.map((c) => `  - ${c.en.title} (${c.zh.title})`)
        : ["  (None selected yet)"]),
      "",
      `[LIKED] (${likeCards.length}):`,
      ...(likeCards.length
        ? likeCards.map((c) => `  - ${c.en.title} (${c.zh.title})`)
        : ["  (None selected yet)"]),
      "",
      "Generated from Mitch's Taiwan Trip Swipe Guide",
    ];
    return lines.join("\n");
  }

  // Event Listeners
  filterPills.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-pill");
    if (!btn) return;
    filterPills.querySelectorAll(".filter-pill").forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    state.filter = btn.dataset.filter;
    renderStack();
  });

  langToggle.addEventListener("click", () => {
    state.lang = state.lang === "en" ? "zh" : "en";
    saveState();
    applyI18n();
    renderStack();
    if (!matchesModal.classList.contains("hidden")) renderSummary();
    if (state.activeDetailId) openDetail(state.activeDetailId);
  });

  btnUndo.addEventListener("click", undoLastSwipe);
  btnNope.addEventListener("click", () => triggerTopSwipe("nope"));
  btnSuper.addEventListener("click", () => triggerTopSwipe("super"));
  btnLike.addEventListener("click", () => triggerTopSwipe("like"));
  btnInfo.addEventListener("click", () => {
    const topCard = cardStack.querySelector('.swipe-card[data-depth="0"]');
    if (topCard) openDetail(topCard.dataset.id);
  });

  closeDetailBtn.addEventListener("click", closeDetail);
  detailModal.addEventListener("click", (e) => {
    if (e.target === detailModal) closeDetail();
  });

  [
    [detailNopeBtn, "nope"],
    [detailSuperBtn, "super"],
    [detailLikeBtn, "like"],
  ].forEach(([btn, decision]) => {
    btn.addEventListener("click", () => {
      if (!state.activeDetailId) return;
      const targetId = state.activeDetailId;
      closeDetail();
      const topCard = cardStack.querySelector(`.swipe-card[data-id="${targetId}"]`);
      commitSwipe(topCard, targetId, decision);
    });
  });

  openMatchesBtn.addEventListener("click", () => {
    renderSummary();
    matchesModal.classList.remove("hidden");
    sendPicks();
  });

  viewSummaryBtn.addEventListener("click", () => {
    renderSummary();
    matchesModal.classList.remove("hidden");
    sendPicks();
  });

  function closeMatches() {
    matchesModal.classList.add("hidden");
    sendPicks();
  }
  closeMatchesBtn.addEventListener("click", closeMatches);
  matchesModal.addEventListener("click", (e) => {
    if (e.target === matchesModal) closeMatches();
  });

  resetDeckBtn.addEventListener("click", () => {
    state.decisions = {};
    state.history = [];
    saveState();
    renderStack();
    showToast(t("resetToast"));
  });

  copySummaryBtn.addEventListener("click", async () => {
    const text = buildExportText();
    try {
      await navigator.clipboard.writeText(text);
      showToast(t("copiedToast"));
    } catch (_) {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showToast(t("copiedToast"));
    }
  });

  downloadSummaryBtn.addEventListener("click", () => {
    const blob = new Blob([buildExportText()], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Mitch_Taiwan_Trip_Wishlist.txt";
    a.click();
    URL.revokeObjectURL(url);
  });

  document.addEventListener("keydown", (e) => {
    if (!matchesModal.classList.contains("hidden")) {
      if (e.key === "Escape") closeMatches();
      return;
    }
    if (!detailModal.classList.contains("hidden")) {
      if (e.key === "Escape") closeDetail();
      return;
    }
    if (e.key === "ArrowLeft") triggerTopSwipe("nope");
    else if (e.key === "ArrowRight") triggerTopSwipe("like");
    else if (e.key === "ArrowUp") {
      e.preventDefault();
      triggerTopSwipe("super");
    } else if (e.key === "z" || e.key === "Z" || e.key === "Backspace") {
      undoLastSwipe();
    } else if (e.key === " " || e.key === "Enter") {
      const topCard = cardStack.querySelector('.swipe-card[data-depth="0"]');
      if (topCard) {
        e.preventDefault();
        openDetail(topCard.dataset.id);
      }
    }
  });

  // Init
  loadState();
  applyI18n();
  renderStack();
})();
