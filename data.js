const I18N = {
  en: {
    appTitle: "Mitch's Taiwan Trip",
    appSubtitle: "Apr–May 2027 · Taipei to Kaohsiung Concert",
    matchesBtn: "Matches",
    filterAll: "All Stops (36)",
    filterNorth: "North 台北",
    filterCentral: "Central 苗栗/台中",
    filterMountain: "Mountains 山海",
    filterSouth: "South 台南/高雄",
    filterVeg: "Veg Eats 蔬食",
    doneTitle: "All stops reviewed",
    doneDesc: "Your custom Taipei-to-Kaohsiung road trip wishlist is ready to review and share.",
    viewSummary: "View Match List",
    resetDeck: "Swipe Again",
    keyboardHint: "Drag card or press Left Skip · Up Must-Do · Right Like · Space Details",
    metaDrive: "DRIVE & ROUTE",
    metaBestTime: "BEST TIME",
    aboutPlace: "Curator's Note",
    vegGuide: "Vegetarian Dining (Egg & Dairy Friendly)",
    proTip: "Local Tip",
    skipBtn: "Skip",
    superBtn: "Must Do",
    likeBtn: "Like",
    summaryTitle: "Mitch's Taiwan Match List",
    summarySub: "Copy & share this list so we can lock in the 4–7 day route.",
    summarySubAuto: "Your picks are sent to your Taiwan hosts automatically, so we can lock in the 4–7 day route.",
    sending: "Sending your picks…",
    sentOk: "Sent to your Taiwan hosts ✓",
    sendFail: "Couldn't send automatically. Please copy the list and message it to us.",
    statMust: "Must-Do",
    statLiked: "Liked",
    statSkipped: "Skipped",
    copyResult: "Copy Wishlist for Line / WhatsApp",
    downloadTxt: "Download .txt",
    stampLike: "YES",
    stampNope: "SKIP",
    stampSuper: "MUST DO",
    moreInfo: "Details",
    restore: "Restore",
    mustGroup: "MUST-DO HIGHLIGHTS",
    likeGroup: "LIKED STOPS & EATS",
    skipGroup: "SKIPPED (CLICK TO RESTORE)",
    emptyGroup: "No items here yet.",
    copiedToast: "Copied. Paste into Line or WhatsApp to share.",
    resetToast: "Deck reset. Start swiping.",
    undoneToast: "Restored previous card.",
  },
  zh: {
    appTitle: "Mitch 台灣自駕冒險",
    appSubtitle: "2027 4–5月 · 台北一路玩到高雄演唱會",
    matchesBtn: "已選清單",
    filterAll: "全部行程 (36)",
    filterNorth: "北部 台北/新北",
    filterCentral: "中部 苗栗/台中",
    filterMountain: "山海 日月潭/阿里山",
    filterSouth: "南部 台南/高雄",
    filterVeg: "蔬食美食",
    doneTitle: "所有行程都滑完囉",
    doneDesc: "來看看這趟台北到高雄自駕之旅選出的夢幻清單吧。",
    viewSummary: "查看我的配對清單",
    resetDeck: "重新再滑一次",
    keyboardHint: "拖曳卡片，或用鍵盤 ← 跳過 · ↑ 必去 · → 喜歡 · 空白鍵看詳情",
    metaDrive: "車程與路線",
    metaBestTime: "最佳時段",
    aboutPlace: "行程亮點介紹",
    vegGuide: "蛋奶素友善攻略",
    proTip: "在地人建議",
    skipBtn: "跳過",
    superBtn: "必去",
    likeBtn: "想去",
    summaryTitle: "Mitch 的台灣行程配對清單",
    summarySub: "一鍵複製傳給我們，馬上把這趟 4–7 天自駕路線排好。",
    summarySubAuto: "你的選擇會自動傳給台灣這邊的我們，馬上把這趟 4–7 天自駕路線排好。",
    sending: "正在傳送你的選擇…",
    sentOk: "已經傳給台灣這邊了 ✓",
    sendFail: "自動傳送沒成功，請按複製後用訊息傳給我們。",
    statMust: "超級必去",
    statLiked: "喜歡想去",
    statSkipped: "先跳過",
    copyResult: "一鍵複製清單（傳 Line / WhatsApp）",
    downloadTxt: "下載 .txt",
    stampLike: "想去",
    stampNope: "跳過",
    stampSuper: "必去",
    moreInfo: "看介紹",
    restore: "恢復",
    mustGroup: "必去主打行程",
    likeGroup: "喜歡想去的景點與餐廳",
    skipGroup: "已跳過（可隨時恢復）",
    emptyGroup: "目前還沒有項目。",
    copiedToast: "已複製清單，可直接貼到 Line 或 WhatsApp 回傳。",
    resetToast: "已重置卡片堆，重新開始滑吧。",
    undoneToast: "已收回上一張卡片。",
  }
};

const CARDS = [
  // --- NORTH (10) ---
  {
    id: "taipei-101-xiangshan",
    region: "north",
    isVeg: false,
    isConcert: false,
    image: "assets/images/taipei-101-xiangshan.jpg",
    en: {
      kicker: "NORTH · TAIPEI SKYLINE",
      title: "Elephant Mountain Sunset & Taipei 101",
      regionLabel: "Taipei · North",
      summary: "A 20-minute stone-step hike to the iconic panoramic view of Taipei 101 lighting up at dusk, with wild fireflies often appearing along the trail in late April.",
      drive: "Taipei City (MRT or short drive)",
      bestTime: "4:45 PM – 6:45 PM",
      desc: "Every first-timer to Taiwan needs that signature Taipei 101 skyline shot, and Xiangshan (Elephant Mountain) is the finest vantage point. Watching the basin shift from golden hour to neon twilight is unforgettable.",
      veg: "Yongkang Street nearby offers vegetarian scallion pancakes with egg, mango shaved ice, and craft bubble tea.",
      tip: "In late April and early May, look near the damp trail edges after sunset for wild fireflies right inside the city."
    },
    zh: {
      kicker: "北部 · 台北天際線",
      title: "象山夕陽步道 & 台北 101 夜景",
      regionLabel: "台北 · 北部",
      summary: "只需爬 15–20 分鐘階梯就能把台北 101 與整座盆地日落夜景收進眼底，4 月底傍晚步道邊還有機會遇到都市螢火蟲。",
      drive: "台北市區（搭捷運或短程移動）",
      bestTime: "16:45 – 18:45（日落藍調）",
      desc: "外國朋友第一次來台北必拍的經典視角。象山步道整備完善、難度親民，從六巨石看台北 101 從夕陽餘暉點亮成璀璨夜景，非常有震撼感。",
      veg: "下山可順道去永康街吃天津蔥抓餅加蛋（不加火腿）或特色芒果冰、珍珠奶茶。",
      tip: "4 月底～5 月初雨後傍晚，象山步道旁草叢常有野生螢火蟲出沒，是意外的小驚喜。"
    }
  },
  {
    id: "jiufen-old-street",
    region: "north",
    isVeg: false,
    isConcert: false,
    image: "assets/images/jiufen-old-street.jpg",
    en: {
      kicker: "NORTH · MOUNTAIN VILLAGE",
      title: "Jiufen Old Street & Cliffside Tea Houses",
      regionLabel: "New Taipei · North",
      summary: "Lantern-lit hillside alleyways overlooking the Pacific Ocean—sipping high-mountain oolong inside historic wooden tea houses straight out of a film.",
      drive: "50 min drive from Taipei",
      bestTime: "4:00 PM – 7:30 PM",
      desc: "Perched on a steep coastal mountain, this former gold-mining town transforms at dusk as hundreds of red lanterns glow above narrow stone staircases. Settle onto a balcony at A-Mei Tea House or Skyline Tea House.",
      veg: "Famous for handmade Taro Balls in sweet ginger syrup, peanut ice cream rolls, and herb-infused mugwort rice cakes—all vegetarian friendly.",
      tip: "Driving lets us park at the outer lot and take the 5-minute shuttle up, skipping the crowded bus queues."
    },
    zh: {
      kicker: "北部 · 山城紅燈籠",
      title: "九份老街山城 & 阿妹茶樓品茗",
      regionLabel: "新北 · 北部",
      summary: "依山面海的層疊紅燈籠老街，在百年木造茶樓露台喝高山烏龍看海灣點燈，是外國旅客評分最高的北部經典地標。",
      drive: "台北出發開車約 50 分鐘",
      bestTime: "16:00 – 19:30（黃昏點燈）",
      desc: "昔日淘金山城在傍晚亮起紅燈籠後美得像電影場景，坐在茶屋陽台吹山風看深澳灣漁火，非常有台灣懷舊韻味。",
      veg: "九份必吃賴阿婆／阿柑姨芋圓、花生捲冰淇淋、紅豆草仔粿通通都是蛋奶素或全素友善。",
      tip: "我們自己開車機動性高，建議停在外圍停車場再轉接駁車進老街，省去找車位時間。"
    }
  },
  {
    id: "shifen-sky-lanterns",
    region: "north",
    isVeg: false,
    isConcert: false,
    image: "assets/images/shifen-sky-lanterns.jpg",
    en: {
      kicker: "NORTH · PINGXI VALLEY",
      title: "Shifen Waterfall & Sky Lanterns",
      regionLabel: "New Taipei · North",
      summary: "Visit Taiwan's widest curtain waterfall in a lush gorge, then paint your wishes onto a giant paper lantern and release it from active railway tracks.",
      drive: "45 min east of Taipei (pairs with Jiufen)",
      bestTime: "1:30 PM – 4:00 PM",
      desc: "Set along the scenic Pingxi branch railway, Shifen pairs dramatic river scenery with one of Taiwan's most iconic cultural rituals. Trains literally roll inches past the shopfronts before you step onto the tracks to launch your lantern.",
      veg: "Easy vegetarian snacks along the street include grilled king oyster mushrooms, sweet corn, and cold ginger tofu pudding.",
      tip: "We can hit Shifen Waterfall and Sky Lanterns in the early afternoon, then drive 25 minutes straight to Jiufen for sunset."
    },
    zh: {
      kicker: "北部 · 平溪鐵道山谷",
      title: "十分瀑布奇景 & 平溪鐵道放天燈",
      regionLabel: "新北 · 北部",
      summary: "先欣賞有「台灣尼加拉瀑布」之稱的寬廣簾幕瀑布，再到鐵道旁親手寫下心願放飛天燈，氣氛滿分。",
      drive: "台北往東開車約 45 分鐘（可與九份串連）",
      bestTime: "13:30 – 16:00",
      desc: "沿著平溪支線鐵道發展的山城聚落，火車貼著老街屋簷駛過非常特別。下午逛完十分瀑布，直接在鐵道上體驗放天燈。",
      veg: "老街上有現烤杏鮑菇、炭烤玉米與冰涼豆花等素食點心。",
      tip: "十分與九份開車相距僅 25 分鐘，排在同一個下午順遊非常剛好。"
    }
  },
  {
    id: "yangmingshan-volcano",
    region: "north",
    isVeg: false,
    isConcert: false,
    image: "assets/images/yangmingshan-volcano.jpg",
    en: {
      kicker: "NORTH · NATIONAL PARK",
      title: "Yangmingshan Volcanoes & Grasslands",
      regionLabel: "Taipei · North",
      summary: "Walk beside steaming sulfur fumaroles at Xiaoyoukeng crater, then stroll across breezy emerald meadows at Qingtiangang just 40 minutes from downtown.",
      drive: "40 min drive north of Taipei",
      bestTime: "9:00 AM – 1:00 PM",
      desc: "Taiwan sits on the Pacific Ring of Fire, and Yangmingshan puts dormant volcanic power right at your fingertips. The contrast between hissing yellow sulfur vents and rolling green buffalo pastures is extraordinary.",
      veg: "Zhuzihu (Bamboo Lake) has mountain restaurants serving stir-fried wild greens, crispy mountain mushrooms, and sweet potato ginger soup.",
      tip: "Late April is often the tail end of Zhuzihu's white Calla Lily season—we can swing by the flower fields for photos."
    },
    zh: {
      kicker: "北部 · 國家公園",
      title: "陽明山小油坑火山地熱 & 擎天崗草原",
      regionLabel: "台北 · 北部",
      summary: "離台北市區僅 40 分鐘的活火山噴氣孔奇景，近距離看硫磺結晶與白煙，接著到擎天崗大草原散步吹風。",
      drive: "台北市區往北開車約 40 分鐘",
      bestTime: "09:00 – 13:00",
      desc: "讓澳洲朋友體驗台灣獨特的火山地形！小油坑的硫磺噴氣孔非常震撼，開上擎天崗又能看到成群水牛與連綿草坡。",
      veg: "竹子湖山產餐廳可以點清炒高山野菜、炸香菇、地瓜薑湯與手工小饅頭，蛋奶素友善。",
      tip: "4 月底剛好還看得到竹子湖白色海芋季的尾聲，順路拍照很漂亮。"
    }
  },
  {
    id: "beitou-hotspring",
    region: "north",
    isVeg: false,
    isConcert: false,
    image: "assets/images/beitou-hotspring.jpg",
    en: {
      kicker: "NORTH · WELLNESS",
      title: "Beitou Thermal Valley & Private Hot Springs",
      regionLabel: "Taipei · North",
      summary: "Jade-green steaming geothermal springs framed by Japanese-era wooden architecture, followed by a private mineral hot spring soak.",
      drive: "30 min from downtown Taipei (pairs with Yangmingshan)",
      bestTime: "2:00 PM – 5:30 PM",
      desc: "Beitou's hot spring culture blends Taiwanese hospitality with Japanese bathhouse heritage. Visit the misty Thermal Valley and the timber-built Beitou Library before unwinding in mineral-rich white sulfur waters.",
      veg: "Great vegetarian ramen and Japanese-style veggie rice bowls are available around Xinbeitou Station.",
      tip: "Booking a private hot spring room for an hour after a morning hike is the ultimate jet-lag cure."
    },
    zh: {
      kicker: "北部 · 溫泉療癒",
      title: "北投地熱谷 & 日式白磺溫泉體驗",
      regionLabel: "台北 · 北部",
      summary: "翠綠冒煙的奇幻地熱谷搭配綠建築木造圖書館，下午預約一間質感湯屋泡白磺溫泉，徹底消除長途飛行的疲憊。",
      drive: "台北市區開車約 30 分鐘（可接陽明山）",
      bestTime: "14:00 – 17:30",
      desc: "北投保留了濃厚的日式溫泉鄉氛圍，地熱谷終年煙霧繚繞，泡完溫泉還能在溫泉博物館與百年老樹間散步。",
      veg: "新北投站周邊有多間提供素食拉麵與日式蔬食定食的小店。",
      tip: "跟陽明山排在同一天，上午爬山看火山、下午下山泡湯剛剛好。"
    }
  },
  {
    id: "dihua-dadaocheng",
    region: "north",
    isVeg: false,
    isConcert: false,
    image: "assets/images/dihua-dadaocheng.jpg",
    en: {
      kicker: "NORTH · HERITAGE & RIVERSIDE",
      title: "Dadaocheng Historic Street & Wharf Sunset",
      regionLabel: "Taipei · North",
      summary: "19th-century baroque shophouses packed with artisan tea merchants and indie cafes, opening out to a breezy riverside container bar at sunset.",
      drive: "West Taipei (easy parking at Dadaocheng Wharf)",
      bestTime: "3:30 PM – 7:00 PM",
      desc: "Dihua Street is Taipei's oldest merchant quarter—preserved red-brick arcades now house specialty oolong tea bars, craft boutiques, and stylish retro cafes. Walk out the floodgate to Pier 5 for sunset drinks over the Tamsui River.",
      veg: "Try traditional almond tea, peanut soup, and vegetarian dry noodles in Dihua alleys, plus wood-fired veggie pizza by the wharf.",
      tip: "Great spot for Mitch to pick up authentic Taiwanese loose-leaf tea or dried mango gifts for back home."
    },
    zh: {
      kicker: "北部 · 百年老街與河岸夕陽",
      title: "大稻埕迪化街茶行 & 碼頭貨櫃夕陽",
      regionLabel: "台北 · 北部",
      summary: "走進百年巴洛克紅磚老屋喝精品台灣茶、逛文創選物店，傍晚直接走到大稻埕碼頭貨櫃市集看淡水河日落小酌。",
      drive: "台北大同區（碼頭旁有大型停車場）",
      bestTime: "15:30 – 19:00",
      desc: "台北最具生活感與歷史溫度的街區，保留傳統中藥行、南北貨與新潮老宅咖啡廳的混搭魅力，日落時分在河岸吹風非常愜意。",
      veg: "迪化街有古早味杏仁茶、花生湯、素食乾拌麵，碼頭貨櫃市集也有素食披薩與調酒。",
      tip: "這裡非常適合幫 Mitch 買高品質台灣烏龍茶葉或果乾當澳洲伴手禮。"
    }
  },
  {
    id: "maokong-gondola",
    region: "north",
    isVeg: false,
    isConcert: false,
    image: "assets/images/maokong-gondola.jpg",
    en: {
      kicker: "NORTH · TEA MOUNTAINS",
      title: "Maokong Crystal Gondola & Night Tea",
      regionLabel: "Taipei · North",
      summary: "Glide above emerald forest ridges in a glass-bottom cable car to hilltop tea terraces overlooking the Taipei skyline at night.",
      drive: "Southern Taipei (Zoo Station or drive up)",
      bestTime: "5:00 PM – 9:00 PM",
      desc: "Maokong is Taipei's historic Tieguanyin tea-growing village. Take the Crystal Cabin gondola up at sunset and settle into an open-air hillside teahouse where you brew your own gongfu tea while looking down at the city lights.",
      veg: "Maokong teahouses are famous for Tieguanyin tea-infused vegetarian fried rice, crispy tea-leaf tempura, and tea-flavored soft serve.",
      tip: "Ask for the 'Crystal Cabin' line—the glass floor views over the forest canopy are worth the extra few minutes."
    },
    zh: {
      kicker: "北部 · 貓空茶山夜景",
      title: "貓空水晶纜車 & 山頂夜茶體驗",
      regionLabel: "台北 · 北部",
      summary: "搭乘透明地板的水晶纜車飛越森林山谷，在山頂茶園露台一邊自己泡木柵鐵觀音、一邊俯瞰台北盆地百萬夜景。",
      drive: "台北市文山區（可直接開車上山或搭纜車）",
      bestTime: "17:00 – 21:00",
      desc: "台北人私藏的夜晚放空聖地！木柵鐵觀音茶韻濃厚，在山風徐徐的半露天茶屋吃茶香料理、聊天喝茶，非常放鬆。",
      veg: "貓空茶餐廳多半可做蛋奶素版的鐵觀音茶炒飯、炸茶葉天婦羅、茶香豆腐與鐵觀音霜淇淋。",
      tip: "推薦選排「水晶車廂」，腳下透明玻璃俯瞰山谷樹海很有趣。"
    }
  },
  {
    id: "national-palace-museum",
    region: "north",
    isVeg: false,
    isConcert: false,
    image: "assets/images/national-palace-museum.jpg",
    en: {
      kicker: "NORTH · WORLD-CLASS MUSEUM",
      title: "National Palace Museum & Zhishan Garden",
      regionLabel: "Taipei · North",
      summary: "Home to 700,000 imperial artifacts spanning 5,000 years—including the famous Jadeite Cabbage—flanked by a serene Song-dynasty classical garden.",
      drive: "25 min north of downtown Taipei",
      bestTime: "9:30 AM – 12:30 PM",
      desc: "Even if you aren't usually a museum person, the sheer craftsmanship of the miniature carved olive-pit boats, bronze vessels, and porcelain here is mind-blowing. Step outside afterward into the tranquil koi ponds of Zhishan Garden.",
      veg: "Silks Palace (故宮晶華) next door offers refined vegetarian set menus, or head to nearby Shilin for modern veggie cafes.",
      tip: "Grab the English audio guide—it turns the tiny imperial curiosities into fascinating stories."
    },
    zh: {
      kicker: "北部 · 世界級文化殿堂",
      title: "國立故宮博物院 & 至善園古風庭園",
      regionLabel: "台北 · 北部",
      summary: "收藏近 70 萬件歷代皇室珍寶（翠玉白菜、肉形石、精雕象牙球），逛完還能在旁邊宋代風格的至善園餵錦鯉散步。",
      drive: "台北市士林區（市區開車約 25 分鐘）",
      bestTime: "09:30 – 12:30（避開午後人潮）",
      desc: "就算平常不常逛博物館，親眼看到清代工匠在幾公分橄欖核上雕刻的小船與百層象牙球依然會非常驚嘆，是認識華夏工藝史的最佳窗口。",
      veg: "旁邊故宮晶華有提供精緻素食套餐，或開車下山到士林天母吃蔬食早午餐。",
      tip: "建議幫 Mitch 租借英文語音導覽，聽文物背後的故事會有趣非常多。"
    }
  },
  {
    id: "raohe-night-market",
    region: "north",
    isVeg: true,
    isConcert: false,
    image: "assets/images/raohe-night-market.jpg",
    en: {
      kicker: "NORTH · STREET FOOD",
      title: "Raohe Night Market Vegetarian Crawl",
      regionLabel: "Taipei · Veg Eats",
      summary: "One of Taipei's oldest, easiest-to-walk night markets beside a glowing riverside temple—curated for vegetarian street snacks.",
      drive: "Songshan District, Taipei",
      bestTime: "6:30 PM – 10:00 PM",
      desc: "No Taiwan trip is complete without the electric energy of a night market. Raohe is a single glowing pedestrian lane beside Ciyou Temple and Rainbow Bridge, making it ideal for first-timers.",
      veg: "Top vegetarian picks: crispy stinky tofu (veggie sauce), sweet potato QQ balls, charcoal-grilled king oyster mushrooms, herbal veggie soup, and fresh papaya milk.",
      tip: "With us translating at each stall, you can sample street food stress-free knowing there's zero meat broth or lard."
    },
    zh: {
      kicker: "北部 · 台灣夜市靈魂",
      title: "饒河街夜市「素食友善」小吃巡禮",
      regionLabel: "台北 · 蔬食",
      summary: "緊鄰金碧輝煌慈祐宮的台北經典觀光夜市，單一動線好逛又整潔，帶 Mitch 專攻地瓜球、素臭豆腐、烤杏鮑菇與木瓜牛奶。",
      drive: "台北市松山區（周邊停車場多）",
      bestTime: "18:30 – 22:00",
      desc: "外國朋友來台灣絕對要體驗夜市氛圍。饒河夜市入口就是壯觀的松山慈祐宮，旁邊還有彩虹橋河濱可以散步消化。",
      veg: "幫 Mitch 鎖定蛋奶素必吃：現炸地瓜球、素食酥炸臭豆腐、醬烤杏鮑菇、拔絲地瓜、愛玉檸檬、木瓜牛奶與珍珠奶茶。",
      tip: "有我們兩個在地人幫忙確認醬料與湯底，Mitch 可以放心大吃特吃。"
    }
  },
  {
    id: "taipei-baganhood",
    region: "north",
    isVeg: true,
    isConcert: false,
    image: "assets/images/taipei-baganhood.jpg",
    en: {
      kicker: "NORTH · PLANT-BASED DINING",
      title: "BaganHood Vegan Bistro & Fruitful Food",
      regionLabel: "Taipei · Veg Eats",
      summary: "Taipei's sleekest plant-based bistro serving truffle burgers and craft cocktails—or go all-out at Fruitful Food's legendary vegetarian buffet.",
      drive: "Xinyi / Songshan District, Taipei",
      bestTime: "Lunch or Dinner",
      desc: "Taiwan is a global leader in creative vegetarian cuisine. BaganHood brings Melbourne-style industrial-chic vibes with indulgent plant-based comfort plates, while Fruitful Food offers an enormous international veggie buffet.",
      veg: "100% Vegetarian / Vegan menus with clear English labeling. Try BaganHood's Truffle Pizza and plant-based fried 'chicken', or Fruitful Food's Japanese veggie sushi.",
      tip: "Book ahead for dinner—both spots are huge favorites among Taipei locals and expats."
    },
    zh: {
      kicker: "北部 · 台北質感蔬食",
      title: "BaganHood 蔬食餐酒館 & 果然匯",
      regionLabel: "台北 · 蔬食",
      summary: "松菸旁超人氣時尚蔬食餐酒館（松露漢堡與調酒超強），或是去「果然匯」體驗上百道多國料理的頂級蔬食百匯。",
      drive: "台北市信義／大安區",
      bestTime: "午餐或晚餐聚餐",
      desc: "台灣素食餐廳的水準會讓澳洲朋友大開眼界。BaganHood 像台北最潮的歐美餐酒館，而果然匯則是連肉食者都讚不絕口的精緻蔬食自助餐。",
      veg: "全菜單皆為蔬食（蛋奶素／純素標示明確），有英文菜單，完全不用擔心踩雷。",
      tip: "兩間都非常熱門，確定日期後記得提前一兩週線上訂位。"
    }
  },

  // --- CENTRAL (8) ---
  {
    id: "sanyi-tung-fireflies",
    region: "central",
    isVeg: false,
    isConcert: false,
    image: "assets/images/sanyi-tung-fireflies.jpg",
    en: {
      kicker: "CENTRAL · APR-MAY SEASONAL",
      title: "Sanyi 'May Snow' Tung Blossoms & Fireflies",
      regionLabel: "Miaoli · Central",
      summary: "A late-April/early-May exclusive: hike trails carpeted in drifting white Tung flowers by afternoon, then watch thousands of fireflies glow at dusk.",
      drive: "1.5 hrs south of Taipei via Freeway 1",
      bestTime: "3:30 PM – 8:00 PM (Late Apr / Early May)",
      desc: "Your travel dates hit Taiwan's magical spring overlap. Hakka mountain trails in Miaoli turn white with falling Tung blossoms ('May Snow'), and as darkness settles, the forest valleys flicker with fireflies.",
      veg: "Sanyi's Hakka villages serve vegetarian Hakka lei-cha (pounded tea rice bowl) and traditional mugwort rice cakes.",
      tip: "Bring a light jacket and avoid bright white phone flashes around fireflies—guides use red-filtered lights."
    },
    zh: {
      kicker: "中部 · 4–5月季節限定",
      title: "苗栗三義「五月雪」油桐花 & 夜間賞螢",
      regionLabel: "苗栗 · 中部",
      summary: "4 月底～5 月初才看得到的台灣季節雙重奏！下午漫步飄落如雪的白色油桐花山徑，入夜看滿山谷螢火蟲閃爍。",
      drive: "台北往南開國道一號約 1.5 小時",
      bestTime: "15:30 – 20:00（賞花接賞螢）",
      desc: "Mitch 這趟來的時間點非常剛好，正值苗栗客家山城油桐花盛開與螢火蟲大爆發的交會期，這種森林螢光體驗在澳洲非常難得。",
      veg: "可順道體驗客家「擂茶」DIY 與素食客家麻糬、艾草粄，堅果茶香濃郁且蛋奶素可食。",
      tip: "賞螢記得穿薄長袖與運動鞋，且不能開手電筒白光或閃光燈。"
    }
  },
  {
    id: "miaoli-shengsing",
    region: "central",
    isVeg: false,
    isConcert: false,
    image: "assets/images/miaoli-shengsing.jpg",
    en: {
      kicker: "CENTRAL · HERITAGE RAIL BIKE",
      title: "Shengxing Station & Old Mountain Rail Bike",
      regionLabel: "Miaoli · Central",
      summary: "Pedal electric-assisted rail bikes across towering brick viaducts and through century-old mountain tunnels in Taiwan's highest historic train station.",
      drive: "15 min from Sanyi interchange",
      bestTime: "10:00 AM – 3:00 PM",
      desc: "Built in 1906, Shengxing is a charming wooden mountain station surrounded by misty hills. The decommissioned tracks have been turned into Taiwan's coolest Rail Bike route—gliding 33 meters high across the Longteng Broken Bridge ruins.",
      veg: "Enjoy Hakka ginger-tea mochi and grilled vegetarian rice-blood cakes along the nostalgic station street.",
      tip: "Rail Bike tickets must be booked online in advance—we can grab the Route C tunnel-and-bridge run!"
    },
    zh: {
      kicker: "中部 · 舊山線鐵道體驗",
      title: "勝興車站 & 舊山線鐵道自行車",
      regionLabel: "苗栗 · 中部",
      summary: "騎乘電動輔助鐵道自行車，穿梭百年磚造隧道並高空橫越壯觀的魚藤坪龍騰斷橋遺址，是苗栗超受好評的特色活動。",
      drive: "國道一號三義交流道下約 15 分鐘",
      bestTime: "10:00 – 15:00（需預約梯次）",
      desc: "1906 年建成的木造勝興車站是台鐵昔日最高點，如今舊山線鐵道變身超好玩的 Rail Bike，吹著山風看 33 公尺高的磚拱斷橋非常過癮。",
      veg: "車站老街可吃客家黑糖麻糬、擂茶冰沙與素食草仔粿。",
      tip: "鐵道自行車非常熱門，確定要玩的話需提前上網預訂 C 路線（含隧道與斷橋視角）。"
    }
  },
  {
    id: "taichung-miyahara",
    region: "central",
    isVeg: false,
    isConcert: false,
    image: "assets/images/taichung-miyahara.jpg",
    en: {
      kicker: "CENTRAL · TAICHUNG ICON",
      title: "Miyahara Ice Cream Palace",
      regionLabel: "Taichung · Central",
      summary: "A 1927 red-brick ophthalmology clinic reborn as a Hogwarts-style dessert library—featuring 50+ Taiwanese tea, chocolate, and tropical fruit gelatos.",
      drive: "2 hrs south of Taipei / 45 min from Miaoli",
      bestTime: "1:30 PM – 4:30 PM",
      desc: "Step inside Miyahara and look up at soaring timber bookshelves, mirrored ceilings, and ornate packaging that feels like a movie set. Build a loaded sundae crowned with handmade pineapple cakes and cheesecake.",
      veg: "All gelatos, pineapple pastries, and Taiwanese tea tastings at Miyahara are lacto-ovo vegetarian friendly.",
      tip: "Skip the basic vanilla—go straight for 'Alishan Oolong', 'Oriental Beauty Tea', or 'Tainan Mango' scoops."
    },
    zh: {
      kicker: "中部 · 台中必訪地標",
      title: "宮原眼科冰淇淋圖書館 & 綠川",
      regionLabel: "台中 · 中部",
      summary: "1927 年日治時期眼科醫院變身哈利波特魔法圖書館！品嚐超過 50 種台灣茶、單品巧克力與熱帶水果口味冰淇淋。",
      drive: "苗栗往南約 45 分鐘（台北直下約 2 小時）",
      bestTime: "13:30 – 16:30",
      desc: "挑高木質書牆與紅磚拱廊非常壯觀，點一碗配料浮誇的台灣烏龍茶／土鳳梨酥聖代超好拍，吃完還可以沿著旁邊整治得很美的綠川散步。",
      veg: "宮原眼科冰淇淋、乳酪蛋糕與鳳梨酥皆為蛋奶素友善。",
      tip: "推薦選「東方美人茶」或「半夢半醒之間」等茶類冰淇淋，茶香濃郁非常有台灣特色。"
    }
  },
  {
    id: "taichung-shenji-theater",
    region: "central",
    isVeg: false,
    isConcert: false,
    image: "assets/images/taichung-shenji-theater.jpg",
    en: {
      kicker: "CENTRAL · DESIGN & ARCHITECTURE",
      title: "National Taichung Theater & Shenji Village",
      regionLabel: "Taichung · Central",
      summary: "Toyo Ito's curved, cave-like architectural marvel paired with Shenji New Village—a retro dorm complex filled with indie coffee roasters and craft markets.",
      drive: "Downtown Taichung (15 min between both)",
      bestTime: "2:00 PM – 6:00 PM",
      desc: "Taichung shines with modern design and laid-back creative energy. Marvel at the National Theater's seamless curved walls and rooftop sky garden, then browse indie ceramicists, leather goods, and specialty coffee at Shenji New Village.",
      veg: "Shenji New Village and nearby Calligraphy Greenway boast dozens of stylish vegetarian-friendly brunch cafes and artisan bakeries.",
      tip: "Head up to the National Theater's rooftop garden around 5 PM for breezy skyline views."
    },
    zh: {
      kicker: "中部 · 建築美學與文創",
      title: "臺中國家歌劇院 & 審計新村市集",
      regionLabel: "台中 · 中部",
      summary: "建築大師伊東豊雄設計的無樑柱曲牆美聲涵洞奇景，搭配充滿老宅咖啡廳與手作選物的審計新村文創聚落。",
      drive: "台中市區（兩點車程約 15 分鐘）",
      bestTime: "14:00 – 18:00",
      desc: "台中的城市步調非常適合逛設計與建築！歌劇院內部像天然洞窟般流動，頂樓空中花園超好拍；審計新村則集合了台灣年輕設計師品牌與精品咖啡。",
      veg: "審計新村與草悟道周邊有大量質感早午餐、法式甜點與手沖咖啡廳。",
      tip: "歌劇院免費開放參觀，記得搭電梯上頂樓「空中花園」吹風看七期天際線。"
    }
  },
  {
    id: "gaomei-wetlands",
    region: "central",
    isVeg: false,
    isConcert: false,
    image: "assets/images/gaomei-wetlands.jpg",
    en: {
      kicker: "CENTRAL · COASTAL SUNSET",
      title: "Gaomei Wetlands Sunset Boardwalk",
      regionLabel: "Taichung · Central",
      summary: "Walk out along a wooden pier over mirror-like tidal flats lined with giant coastal wind turbines as the sun melts into the Taiwan Strait.",
      drive: "35 min west of downtown Taichung",
      bestTime: "5:00 PM – 6:30 PM (Tide dependent)",
      desc: "One of Taiwan's most photogenic sunset spots. At low tide, the shallow water reflects the amber sky like a giant mirror while fiddler crabs scuttle through the marsh grass below the boardwalk.",
      veg: "Ideal pre-dinner golden hour stop before driving back into downtown Taichung for a sit-down vegetarian feast.",
      tip: "The coastal breeze can be strong—bring a light windbreaker and check the daily boardwalk tide schedule."
    },
    zh: {
      kicker: "中部 · 西海岸魔幻夕陽",
      title: "高美濕地天空之鏡木棧道",
      regionLabel: "台中 · 中部",
      summary: "沿著海面木棧道走進大片濕地潮間帶，在巨型風車剪影與鏡面般的夕陽倒影中迎接台灣海峽的日落。",
      drive: "台中市區往西開車約 35 分鐘",
      bestTime: "17:00 – 18:30（需配合退潮時間）",
      desc: "台灣西岸最夢幻的日落景點之一！退潮時淺灘像天空之鏡般倒映火燒雲，棧道兩旁還有滿滿招潮蟹與彈塗魚，自駕順道來吹海風非常棒。",
      veg: "看完夕陽剛好開回台中市區吃高質感蔬食晚餐。",
      tip: "海邊風很大記得帶防風外套，出發前查一下木棧道開放潮汐時間最保險。"
    }
  },
  {
    id: "lukang-old-street",
    region: "central",
    isVeg: false,
    isConcert: false,
    image: "assets/images/lukang-old-street.jpg",
    en: {
      kicker: "CENTRAL · ANCIENT PORT TOWN",
      title: "Lukang Old Street & Longshan Temple",
      regionLabel: "Changhua · Central",
      summary: "Step into 18th-century Taiwan—winding red-brick lanes, exquisite woodcarvings at Lukang Longshan Temple, and traditional ox-tongue pastries.",
      drive: "40 min southwest of Taichung",
      bestTime: "10:00 AM – 2:30 PM",
      desc: "Before railways existed, Lukang was Taiwan's second-largest port city. Unlike busier tourist towns, Lukang Longshan Temple feels deeply authentic, with a breathtaking octagonal painted ceiling and peaceful courtyards.",
      veg: "Lukang is famous for traditional vegetarian pastries: crispy Ox-Tongue Biscuits (牛舌餅), Phoenix-Eye Cakes, and warm Almond Tea.",
      tip: "Walk through 'Nine-Turns Alley' and 'Touch-Breast Lane'—quirky historic shortcuts built to block strong coastal winds."
    },
    zh: {
      kicker: "中部 · 百年古鎮文化",
      title: "彰化鹿港老街 & 國定古蹟龍山寺",
      regionLabel: "彰化 · 中部",
      summary: "走進「一府二鹿三艋舺」的清代歷史現場！欣賞工藝極致精湛的鹿港龍山寺八卦藻井，漫步九曲巷與紅磚老街。",
      drive: "台中市區往南開車約 40 分鐘",
      bestTime: "10:00 – 14:30",
      desc: "鹿港保留了台灣最完整的傳統閩南建築與廟宇雕刻藝術，龍山寺的寧靜氣場與八卦藻井木雕讓許多建築迷流連忘返。",
      veg: "鹿港傳統糕餅大多為素食友善：現烤牛舌餅、鳳眼糕、綠豆糕、麵茶與傳統豆花都很值得試試。",
      tip: "別忘了鑽進「摸乳巷」和「九曲巷」拍照，感受古人為了防強風設計的巷弄智慧。"
    }
  },
  {
    id: "taichung-terra-vegan",
    region: "central",
    isVeg: true,
    isConcert: false,
    image: "assets/images/taichung-terra-vegan.jpg",
    en: {
      kicker: "CENTRAL · PLANT-BASED DINING",
      title: "TERRA de Verdant Moroccan Veg Bistro",
      regionLabel: "Taichung · Veg Eats",
      summary: "A gorgeous Moroccan-resort-inspired plant-based bistro serving creative fusion plates like creamy truffle capellini and golden kimchi rolls.",
      drive: "West District, Taichung (near Fine Arts Museum)",
      bestTime: "Dinner (Reservation recommended)",
      desc: "Taichung excels at spacious, design-forward dining, and TERRA de Verdant feels like stepping into a Mediterranean courtyard. Elevated vegetarian comfort food meets botanical zero-proof mocktails.",
      veg: "100% Vegetarian/Vegan menu with clear egg and dairy labeling. Don't miss the Truffle Capellini and Crispy Golden Kimchi Rolls.",
      tip: "Located right by the National Taiwan Museum of Fine Arts—ideal for a relaxed post-dinner walk."
    },
    zh: {
      kicker: "中部 · 台中質感蔬食",
      title: "TERRA de Verdant 摩洛哥風蔬食餐酒",
      regionLabel: "台中 · 蔬食",
      summary: "台中美術館特區超美的度假風蔬食餐酒館！奶油松露細扁麵、金泡菜酥捲與無酒精特調都很有水準，環境寬敞好聊。",
      drive: "台中市西區（國美館附近，好停車）",
      bestTime: "晚餐時段（建議先訂位）",
      desc: "台中餐廳特色就是空間大又有設計感，這家摩洛哥度假風蔬食不只裝潢好拍，餐點融合義式與台式創意，非常對外國朋友胃口。",
      veg: "全蔬食料理（清楚標示純素與蛋奶素），完全不用擔心踩雷。",
      tip: "吃完可以在國美館綠園道散步，或是順道逛附近的勤美誠品商圈。"
    }
  },
  {
    id: "taichung-fengjia-veg",
    region: "central",
    isVeg: true,
    isConcert: false,
    image: "assets/images/taichung-fengjia-veg.jpg",
    en: {
      kicker: "CENTRAL · NIGHT MARKET",
      title: "Fengjia Night Market Vegetarian Eats",
      regionLabel: "Taichung · Veg Eats",
      summary: "Taiwan's largest and trendiest night market—famous for inventing viral street snacks, with plenty of vegetarian gems tucked among the neon.",
      drive: "Xitun District, Taichung",
      bestTime: "7:00 PM – 10:30 PM",
      desc: "Buzzing around Fengjia University, this sprawling night market is where many of Taiwan's newest street food trends are born. Vibrant, energetic, and packed with young locals.",
      veg: "Veggie picks here: baked cheese potatoes, crispy fried mushrooms, sweet potato balls, vegetarian scallion pancakes, and fresh fruit teas.",
      tip: "Park at a slightly outer garage and walk 5 minutes in—driving right up to the market entrance is gridlock."
    },
    zh: {
      kicker: "中部 · 台灣最大夜市",
      title: "逢甲夜市「蛋奶素」美食探索",
      regionLabel: "台中 · 蔬食",
      summary: "全台規模最大、創意小吃發源地！體驗人聲鼎沸的夜市文化，專攻起司馬鈴薯、脆皮炸菇、地瓜球與手搖鮮果茶。",
      drive: "台中市西屯區（建議停外圍停車場）",
      bestTime: "19:00 – 22:30",
      desc: "逢甲夜市緊鄰大學商圈，氣氛年輕熱鬧，各種新奇街頭小吃與潮流小店都在這裡誕生。",
      veg: "蛋奶素必吃推薦：黃金左腿／起司馬鈴薯（選純素或玉米起司口味）、酥炸杏鮑菇、明倫蛋餅（不加肉鬆）、木瓜牛奶。",
      tip: "外圍福星路或文華路停車場停好再步行進入最省時間。"
    }
  },

  // --- MOUNTAINS & NATURE (7) ---
  {
    id: "sun-moon-lake-bike",
    region: "mountain",
    isVeg: false,
    isConcert: false,
    image: "assets/images/sun-moon-lake-bike.jpg",
    en: {
      kicker: "MOUNTAINS · ALPINE CYCLING",
      title: "Sun Moon Lake World-Class Cycling Path",
      regionLabel: "Nantou · Mountains",
      summary: "Pedal across water-skimming wooden bridges along a CNN-ranked 'World's Best' lakeside bike path surrounded by misty emerald peaks.",
      drive: "1 hr 15 min drive from Taichung",
      bestTime: "9:00 AM – 12:30 PM",
      desc: "Set at 748 meters elevation in central Taiwan, Sun Moon Lake is serene and breathtaking. Renting e-bikes near Xiangshan Visitor Center lets you effortlessly cruise the turquoise shoreline and take the gondola up for panoramic views.",
      veg: "Ita Thao Old Street has vegetarian millet mochi, Assam black tea eggs (lacto-ovo!), mountain vegetable tempura, and Ruby #18 Black Tea.",
      tip: "Go for e-bikes so you can enjoy the rolling lakeside hills without breaking a sweat."
    },
    zh: {
      kicker: "山海 · 高山湖泊單車",
      title: "日月潭全球最美環湖水上單車道",
      regionLabel: "南投 · 山海",
      summary: "在被 CNN 評為全球十大最美之一的湖畔水上自行車道騎車，穿越落羽松林與碧綠湖面，遠眺層巒疊嶂。",
      drive: "台中出發開車約 1 小時 15 分鐘",
      bestTime: "09:00 – 12:30",
      desc: "台灣最具代表性的高山湖泊！從向山遊客中心租電動輔助單車騎向山段水上車道最輕鬆寫意，還能順道搭日月潭纜車俯瞰整座湖面。",
      veg: "伊達邵老街必吃：阿薩姆紅茶茶葉蛋（蛋奶素可）、小米麻糬、酥炸山菜菇類，再配一杯道地台茶 18 號紅玉紅茶。",
      tip: "租「電動輔助單車」上坡完全不費力，可以悠閒拍照看風景。"
    }
  },
  {
    id: "sun-moon-lake-sup",
    region: "mountain",
    isVeg: false,
    isConcert: false,
    image: "assets/images/sun-moon-lake-sup.jpg",
    en: {
      kicker: "MOUNTAINS · DAWN ON THE WATER",
      title: "Sun Moon Lake Sunrise SUP & Tea Tasting",
      regionLabel: "Nantou · Mountains",
      summary: "Glide across mirror-still alpine waters on a stand-up paddleboard as morning mist rises off the lake, followed by a single-estate black tea tasting.",
      drive: "Nantou (stay overnight by the lake)",
      bestTime: "6:00 AM – 8:30 AM",
      desc: "Before the tour boats wake up, Sun Moon Lake turns into a silent sheet of glass. Guided sunrise SUP sessions are beginner-friendly and include drone/water photos. Afterward, warm up at a local Assam & Ruby #18 tea estate in Yuchi.",
      veg: "Pair your morning paddle with hearty vegetarian breakfast bowls or Taiwanese tea-leaf eggs and steamed buns.",
      tip: "Late April / early May is also Sun Moon Lake's Firefly Season around Taomi Eco-Village if you stay the night."
    },
    zh: {
      kicker: "山海 · 清晨水上體驗",
      title: "日月潭晨間薄霧 SUP 立槳 & 紅玉紅茶",
      regionLabel: "南投 · 山海",
      summary: "在遊艇還沒開航的清晨，划著 SUP 立槳滑進如鏡面般的霧氣山水畫裡，上岸後再去魚池莊園喝世界頂級紅玉紅茶。",
      drive: "南投日月潭（建議湖畔住一晚）",
      bestTime: "06:00 – 08:30（日出晨霧最美）",
      desc: "澳洲人通常很愛水上活動，但在海拔 750 公尺的高山霧氣湖面划 SUP 是完全不同的體驗！教練會幫忙拍空拍美照，初學者也能輕鬆上手。",
      veg: "上岸後在魚池鄉品嚐阿薩姆與台茶 18 號紅玉紅茶，搭配現烤手工紅茶吐司與蛋奶素早午餐。",
      tip: "4 月底～5 月初正好也是日月潭桃米生態村的賞螢季，晚上還能加碼看螢火蟲。"
    }
  },
  {
    id: "cingjing-farm",
    region: "mountain",
    isVeg: false,
    isConcert: false,
    image: "assets/images/cingjing-farm.jpg",
    en: {
      kicker: "MOUNTAINS · HIGHEST ROAD IN TAIWAN",
      title: "Cingjing Alpine Meadows & Hehuanshan Drive",
      regionLabel: "Nantou · Mountains",
      summary: "Cruise Taiwan's highest paved highway up to 3,275 meters at Wuling Pass—dramatic cloud-level ridges, alpine wildflowers, and crisp mountain air.",
      drive: "1 hr up from Sun Moon Lake / Puli",
      bestTime: "Morning – Early Afternoon",
      desc: "If Mitch loves epic road-trip driving, Highway 14A up past Cingjing Farm to Hehuanshan (Wuling Pass) is Taiwan's ultimate mountain drive. Clouds literally drift across the asphalt below jagged 3,000-meter peaks.",
      veg: "Puli and Cingjing offer comforting vegetarian Yunnan-style mushroom hotpots and fresh mountain bamboo shoot dishes.",
      tip: "Even in late April, Wuling at 3,275m can be 8–12°C—pack a warm jacket if we drive all the way to the pass."
    },
    zh: {
      kicker: "山海 · 台灣公路最高點",
      title: "清境青青草原 & 合歡山武嶺公路自駕",
      regionLabel: "南投 · 山海",
      summary: "開上台灣公路最高點海拔 3,275 公尺的合歡山武嶺！壯闊的高山稜線、雲海翻騰與清境翠綠牧場，是自駕迷的天堂。",
      drive: "日月潭／埔里往山上開約 1 小時",
      bestTime: "上午至午後（避開午後起霧）",
      desc: "既然是開車自駕遊，台 14 甲線一路攀升到合歡山武嶺絕對是台灣最震撼的山海公路！雲霧就在車窗邊流動，視野開闊到不可思議。",
      veg: "埔里與清境沿線有許多蛋奶素友善的雲南百菇養生鍋與高山鮮蔬料理。",
      tip: "即使平地快 30 度，武嶺山上氣溫常只有 10 度上下，上山務必多帶一件保暖外套。"
    }
  },
  {
    id: "alishan-railway",
    region: "mountain",
    isVeg: false,
    isConcert: false,
    image: "assets/images/alishan-railway.jpg",
    en: {
      kicker: "MOUNTAINS · BUCKET LIST",
      title: "Alishan Forest Railway & Giant Cypress",
      regionLabel: "Chiayi · Mountains",
      summary: "Ride a century-old narrow-gauge mountain train into misty 2,200m cloud forests of 2,000-year-old red cypress trees and sea-of-clouds sunrises.",
      drive: "2 hrs scenic mountain drive from Chiayi / Sun Moon Lake",
      bestTime: "Early Sunrise + Morning Forest Walk",
      desc: "Alishan is Taiwan's quintessential alpine wonderland. Take the pre-dawn Zhushan train for sunrise over a sea of clouds, then wander silent wooden boardwalks beneath towering sacred cypress giants.",
      veg: "Alishan mountain lodges serve hearty Taiwanese mountain veggie hotpots loaded with bamboo shoots, wild greens, tofu, and mushrooms.",
      tip: "Keep an eye out for wild Formosan rock macaques and Mikado pheasants along the quieter forest trails."
    },
    zh: {
      kicker: "山海 · 台灣必訪夢幻秘境",
      title: "阿里山百年森林小火車 & 千年神木群",
      regionLabel: "嘉義 · 山海",
      summary: "搭百年高山森林鐵道看祝山雲海日出，漫步在海拔 2,200 公尺的千年紅檜神木雲霧森林中，芬多精濃度爆表。",
      drive: "嘉義市區或日月潭開上山約 2 小時",
      bestTime: "清晨日出 ＋ 上午森林步道",
      desc: "外國人心中最夢幻的台灣高山景點！走在霧氣繚繞的巨木群棧道，兩旁都是兩千多年的紅檜神木，彷彿走進奇幻電影世界。",
      veg: "園區與商店街有暖呼呼的蛋奶素高山野菜火鍋、鮮甜竹筍湯與山葵豆腐。",
      tip: "清晨祝山觀日出溫度偏低，建議洋蔥式穿搭。"
    }
  },
  {
    id: "alishan-tea-trail",
    region: "mountain",
    isVeg: false,
    isConcert: false,
    image: "assets/images/alishan-tea-trail.jpg",
    en: {
      kicker: "MOUNTAINS · SPRING TEA HARVEST",
      title: "Shizhuo Tea Trails & Spring High-Mountain Oolong",
      regionLabel: "Chiayi · Mountains",
      summary: "Hike wooden boardwalks weaving between manicured emerald tea terraces and bamboo groves—then taste freshly picked April/May spring oolong.",
      drive: "Along the Alishan Highway (40 min below main park)",
      bestTime: "Morning or Late Afternoon Mist",
      desc: "Late April is the coveted spring tea-picking season in Alishan. Shizhuo's 'Five Trails' (Tea, Mist, Cloud, Sunset, Cherry) wind directly through hillside oolong plantations before dropping you into family-run glass tea houses.",
      veg: "Tea-infused vegetarian set meals and crispy tea-leaf snacks are easy to find at local farm-to-table tea houses.",
      tip: "Alishan Jin Xuan (Milk Oolong) has a natural creamy aroma with zero dairy added—Mitch will love tasting it straight from the farm."
    },
    zh: {
      kicker: "山海 · 春季採茶季限定",
      title: "阿里山石棹茶園步道 & 現泡春茶",
      regionLabel: "嘉義 · 山海",
      summary: "走在雲霧竹林與整齊翠綠的高山茶園棧道間，4 月底剛好遇上春茶採收季，直接在產地茶屋喝現泡阿里山金萱與烏龍。",
      drive: "阿里山公路沿線（距主園區約 40 分鐘）",
      bestTime: "上午茶園散步 ＋ 午後品茗",
      desc: "石棹「霧之道、茶之道、雲之道」是攝影師最愛的秘境步道！穿過孟宗竹林就是整片層疊茶園，風景完全不輸國外莊園。",
      veg: "山區茶屋多提供茶香素食簡餐、手工茶點與高山野菜料理。",
      tip: "一定要讓 Mitch 試試天然帶有奶香的「阿里山金萱烏龍」，外國朋友通常超驚豔。"
    }
  },
  {
    id: "fenqihu-fireflies",
    region: "mountain",
    isVeg: false,
    isConcert: false,
    image: "assets/images/fenqihu-fireflies.jpg",
    en: {
      kicker: "MOUNTAINS · APR-MAY SEASONAL",
      title: "Fenqihu Old Street & Valley Fireflies",
      regionLabel: "Chiayi · Mountains",
      summary: "A nostalgic timber railway village famous for flaky baked donuts and wild mountain aiyu jelly—followed by glowing April–May firefly walks.",
      drive: "45 min down from Alishan main park",
      bestTime: "Afternoon Snacks + 7:00 PM Fireflies",
      desc: "Tucked halfway up Alishan, Fenqihu's mossy wooden alleys and century-old train garage feel timeless. Grab a warm brown-sugar donut, then join an evening walk in nearby Guanghua or Ruili where thousands of fireflies light up the valley.",
      veg: "Fenqihu's famous wood-baked donuts (lacto-ovo!), wild hand-washed Aiyu Jelly with lemon, and mugwort cakes are all vegetarian.",
      tip: "Grab a cup of locally grown Alishan pour-over coffee—Chiayi's mountain coffee has won international awards."
    },
    zh: {
      kicker: "山海 · 4–5月限定賞螢",
      title: "奮起湖懷舊老街 & 阿里山星空賞螢",
      regionLabel: "嘉義 · 山海",
      summary: "雲霧繚繞的百年木造鐵道老街，吃現烤脆皮甜甜圈與野生手洗愛玉，晚上在光華或瑞里山谷看螢火蟲與滿天星斗同時閃耀。",
      drive: "阿里山森林遊樂區下山約 45 分鐘",
      bestTime: "下午逛老街 ＋ 19:00 夜間賞螢",
      desc: "奮起湖沒有湖，卻有超有味道的山城老街與百年蒸汽火車庫！4–5 月正好是奮起湖與瑞里一帶的螢火蟲旺季，夜晚山谷像鋪滿會飛的星星。",
      veg: "奮起湖必吃百年檜木甜甜圈（蛋奶素）、野生手洗愛玉冰、草仔粿與山葵餅乾，全都是素食友善。",
      tip: "阿里山精品咖啡近年在國際獲獎無數，在老街找間小店喝杯手沖非常享受。"
    }
  },
  {
    id: "taiping-suspension-bridge",
    region: "mountain",
    isVeg: false,
    isConcert: false,
    image: "assets/images/taiping-suspension-bridge.jpg",
    en: {
      kicker: "MOUNTAINS · CLOUD WALK",
      title: "Taiping Suspension Bridge & Cloud Sea",
      regionLabel: "Chiayi · Mountains",
      summary: "Taiwan's highest and longest scenic suspension bridge—spanning 281 meters across a dramatic mountain gorge at 1,000 meters elevation.",
      drive: "30 min off Freeway 3 (Meishan, Chiayi)",
      bestTime: "Morning or Late Afternoon",
      desc: "Driving up the famous 36 hairpin bends of Meishan brings you to Taiping Suspension Bridge, suspended high above the Chianan Plain. On clear days you can see all the way to the coast; in mist, you literally walk through clouds.",
      veg: "Stroll Taiping Old Street right at the bridge exit for mountain tea eggs, vegetarian sweet potato cakes, and winter melon tea.",
      tip: "Easy detour right off Freeway 3 on the drive between Taichung and Tainan if you want mountain drama without a full Alishan overnight."
    },
    zh: {
      kicker: "山海 · 雲端吊橋",
      title: "嘉義梅山太平雲梯 & 雲海咖啡",
      regionLabel: "嘉義 · 山海",
      summary: "海拔 1,000 公尺、全長 281 公尺的全台最高景觀吊橋！晴天可遠眺嘉南平原與台灣海峽，起霧時就像漫步在雲端。",
      drive: "國道三號梅山交流道上山約 30 分鐘",
      bestTime: "上午或傍晚雲霧時段",
      desc: "開過著名的梅山 36 彎就能抵達太平雲梯，是不想在阿里山過夜時最棒的高山替代選項，車程短又能看到震撼山谷雲海。",
      veg: "走過吊橋就是太平老街，有植物茶葉蛋、傳統冬瓜茶與高山蔬菜點心。",
      tip: "從台中往台南自駕途中順道拐進來只要半天，視野非常壯闊。"
    }
  },

  // --- SOUTH & CONCERT FINALE (11) ---
  {
    id: "tainan-anping-treehouse",
    region: "south",
    isVeg: false,
    isConcert: false,
    image: "assets/images/tainan-anping-treehouse.jpg",
    en: {
      kicker: "SOUTH · HISTORIC CAPITAL",
      title: "Anping Tree House & Fort Zeelandia",
      regionLabel: "Tainan · South",
      summary: "A 19th-century merchant warehouse completely swallowed by giant banyan tree roots—just steps from Taiwan's 400-year-old Dutch fort.",
      drive: "1 hr 15 min south of Chiayi",
      bestTime: "2:00 PM – 5:30 PM",
      desc: "Tainan is Taiwan's oldest city and cultural soul. Anping Tree House looks straight out of Angkor Wat, with elevated walkways weaving right through living banyan canopies and crumbling brick walls. Pair it with sunset at Anping Old Fort.",
      veg: "Anping's historic lanes hide artisan soy ice cream shops, traditional tofu pudding parlors, and creative vegetarian cafes.",
      tip: "Drive 5 minutes over to Yuguang Island beach right after Anping if you want a laid-back coastal sunset."
    },
    zh: {
      kicker: "南部 · 台灣最古老府城",
      title: "台南安平樹屋 & 安平古堡",
      regionLabel: "台南 · 南部",
      summary: "被百年老榕樹氣根完全吞噬包覆的奇幻老倉庫秘境，搭配四百年歷史的荷蘭熱蘭遮城紅磚遺址，感受最道地的府城底蘊。",
      drive: "嘉義往南開約 1 小時 15 分鐘",
      bestTime: "14:00 – 17:30",
      desc: "來台灣沒去過台南就不算真正認識台灣。安平樹屋的空中木棧道穿梭在盤根錯節的巨型榕樹與紅磚牆之間，視覺效果非常震撼。",
      veg: "安平老街與周邊巷弄有許多純素豆花、黑芝麻霜淇淋與老屋素食咖啡廳。",
      tip: "逛完安平樹屋只要開車 5 分鐘就能到「漁光島」月牙灣看夕陽踩沙。"
    }
  },
  {
    id: "tainan-shennong-street",
    region: "south",
    isVeg: false,
    isConcert: false,
    image: "assets/images/tainan-shennong-street.jpg",
    en: {
      kicker: "SOUTH · NIGHT ALLEYWAYS",
      title: "Shennong Lantern Alley & Heritage Bars",
      regionLabel: "Tainan · South",
      summary: "A preserved Qing-dynasty merchant lane glowing with hand-painted paper lanterns, indie craft shops, and hidden speakeasy cocktail bars.",
      drive: "West Central District, Tainan",
      bestTime: "6:30 PM – 10:30 PM",
      desc: "After dark, Shennong Street turns into one of Taiwan's most atmospheric walking lanes. Wooden two-story townhouses from the 1700s now house boutique gin bars, tea rooms, and vinyl lounges.",
      veg: "Easy walk to Guohua Street and Haian Road for vegetarian spring rolls, fruit platters, and late-night craft drinks.",
      tip: "Park at the Haian Road Underground Garage—you step right up into the heart of Tainan's best night-walk district."
    },
    zh: {
      kicker: "南部 · 府城夜色微醺",
      title: "神農街紅燈籠老巷 & 老屋酒吧",
      regionLabel: "台南 · 南部",
      summary: "入夜後點亮彩繪花燈的清代百年老街，木造老屋裡藏著精品茶館、文創小店與超有格調的老宅調酒吧。",
      drive: "台南市中西區（可停海安路地下停車場）",
      bestTime: "18:30 – 22:30",
      desc: "台南最迷人的就是老街巷弄的夜晚氛圍！神農街兩旁保留了清朝與日治時期的窄長街屋，晚上散步拍照或找間老屋酒吧小酌一杯超級Chill。",
      veg: "步行可達國華街與海安路，有素食潤餅、現切水果盤、古早味冬瓜茶與各類調酒小食。",
      tip: "把車停在海安路地下停車場，上來就是神農街與藝術街區，完全不用在巷子裡找車位。"
    }
  },
  {
    id: "tainan-chimei-museum",
    region: "south",
    isVeg: false,
    isConcert: false,
    image: "assets/images/tainan-chimei-museum.jpg",
    en: {
      kicker: "SOUTH · GRAND ARCHITECTURE",
      title: "Chimei Museum & Sculpture Parkland",
      regionLabel: "Tainan · South",
      summary: "A grand neoclassical palace set in sprawling lakeside gardens—housing the world's largest collection of historic violins, armor, and European art.",
      drive: "15 min south of downtown Tainan (right on the way to Kaohsiung)",
      bestTime: "10:00 AM – 2:00 PM",
      desc: "Surrounded by Apollo fountains and wide green lawns, Chimei Museum feels like a slice of Versailles in southern Taiwan. Inside, the musical instrument gallery features rare Stradivarius violins and automated self-playing orchestras.",
      veg: "The museum's sleek cafe and courtyard bistro offer vegetarian pasta, salads, and great espresso.",
      tip: "Located right next to Highway 1 & Freeway 86—super convenient stop on the drive from Tainan down to Kaohsiung."
    },
    zh: {
      kicker: "南部 · 歐式宮廷美學",
      title: "奇美博物館 & 都會雕塑公園",
      regionLabel: "台南 · 南部",
      summary: "矗立在廣闊草坪與湖泊上的純白歐式宮殿！館內收藏全球最豐富的古董名琴、中世紀兵器盔甲與西方藝術品，園區散步也超美。",
      drive: "台南仁德區（南下往高雄必經之路）",
      bestTime: "10:00 – 14:00",
      desc: "從阿波羅噴泉與奧林帕斯橋走進博物館非常氣派，裡面的「自動樂器演奏廳」與名琴收藏讓許多外國旅客讚嘆不已。",
      veg: "館內義式咖啡廳與餐廳皆有提供蛋奶素義大利麵、沙拉與精緻甜點。",
      tip: "位置就在台南南下高雄的台 86 線旁，當作兩座城市之間的中繼站非常順路。"
    }
  },
  {
    id: "tainan-maosu",
    region: "south",
    isVeg: true,
    isConcert: false,
    image: "assets/images/tainan-maosu.jpg",
    en: {
      kicker: "SOUTH · MICHELIN SELECTED",
      title: "Mao Su (毛蔬) — MICHELIN Asian Vegetarian",
      regionLabel: "Tainan · Veg Eats",
      summary: "Recognized by the MICHELIN Guide! Bold modern Asian comfort dishes—from spicy Sichuan veggie bowls to crispy taro—crafted completely meat-free.",
      drive: "East District, Tainan (easy parking)",
      bestTime: "Lunch or Dinner",
      desc: "While Tainan's traditional snacks often rely on pork lard or shrimp broth, Mao Su lets vegetarians feast on authentic Taiwanese and Southeast Asian flavors in a sleek, contemporary dining room.",
      veg: "100% Vegetarian with clear vegan and lacto-ovo options. Foreigner-friendly service and memorable flavors.",
      tip: "Reserve ahead! If you're craving ramen instead, Tainan also has Komichi Shokudo (cozy Japanese vegan ramen) in the old alleys."
    },
    zh: {
      kicker: "南部 · 米其林推薦蔬食",
      title: "毛蔬 (Mao Su) 米其林入選亞洲蔬食",
      regionLabel: "台南 · 蔬食",
      summary: "榮獲米其林指南推薦的台南質感蔬食餐廳！把川味、南洋與台式料理做成精緻又下飯的無肉佳餚，吃素也能大飽口福。",
      drive: "台南市東區（周邊好停車）",
      bestTime: "午餐或晚餐（建議訂位）",
      desc: "台南傳統小吃常含豬油或蝦湯底，「毛蔬」完美解決這個痛點，讓吃素的朋友也能用現代餐酒館的方式享受道地亞洲辛香美味。",
      veg: "全蔬食菜單，蛋奶素與純素標示清楚，外國朋友點餐也毫無障礙。",
      tip: "若那天想吃拉麵，台南巷弄裡還有超受外國人好評的「純素食堂 こみち食堂」或「太郎中華拉麵」可以備選。"
    }
  },
  {
    id: "tainan-sweets-market",
    region: "south",
    isVeg: true,
    isConcert: false,
    image: "assets/images/tainan-sweets-market.jpg",
    en: {
      kicker: "SOUTH · SWEETS & NIGHT MARKET",
      title: "Anping Tofu Pudding & Open-Air Night Market",
      regionLabel: "Tainan · Veg Eats",
      summary: "Silky cold Douhua (tofu pudding) with brown sugar pearls, followed by Tainan's massive open-air night markets for carnival games and veggie snacks.",
      drive: "Around Tainan City",
      bestTime: "Afternoon Dessert + 7:30 PM Night Market",
      desc: "Tainan is famous across Taiwan for its sweet tooth. Cool off with a classic bowl of Tongji Anping Douhua, then experience Tainan's huge open-air night markets (Garden, Dadong, or Wusheng) packed with retro games and sizzling stalls.",
      veg: "Douhua with boba, red bean, or lemon is naturally vegetarian/vegan! At the night market, grab sweet potato balls, grilled corn, and fresh juice.",
      tip: "Tainan's major night markets rotate by day of the week—we'll take you to whichever massive one is open on our exact night."
    },
    zh: {
      kicker: "南部 · 府城甜食與夜市",
      title: "安平傳統豆花 & 台南大型露天夜市",
      regionLabel: "台南 · 蔬食",
      summary: "滑嫩古早味同記安平豆花配黑糖粉圓，加上台南超有特色的空地型大型露天夜市玩遊戲吃素食小吃。",
      drive: "台南市區移動 10–15 分鐘",
      bestTime: "下午吃豆花 ＋ 19:30 逛夜市",
      desc: "在南部暖陽下吃一碗冰涼滑嫩的傳統豆花超級消暑！晚上再去台南獨特的空地型大夜市（花園／大東／武聖），體驗套圈圈、射氣球與熱鬧夜生活。",
      veg: "傳統豆花（配粉圓、紅豆、檸檬）、杏仁茶與夜市地瓜球、炭烤玉米、拔絲地瓜、現切水果都是素食好朋友。",
      tip: "台南夜市每天開的不一樣（「大大武花大武花」口訣），我們會依實際日期帶你們去當天有開的最大場。"
    }
  },
  {
    id: "kaohsiung-concert",
    region: "south",
    isVeg: false,
    isConcert: true,
    image: "assets/images/kaohsiung-concert.jpg",
    en: {
      kicker: "MAIN EVENT · MAY 2, 2027",
      title: "Kaohsiung Concert Night! (May 2, 2027)",
      regionLabel: "Kaohsiung · May 2",
      summary: "The centerpiece of our entire trip—locked in for May 2, 2027 in sunny Kaohsiung. Swipe to set whether we road-trip before or after the show!",
      drive: "50 min south of Tainan",
      bestTime: "May 2, 2027 (All Evening)",
      desc: "Everything on this 4–7 day adventure connects to May 2, 2027 in Kaohsiung! Easy MRT access to the venue, massive stadium atmosphere, and warm southern harbor nights for post-concert drinks.",
      veg: "We'll fuel up with a great vegetarian pre-concert dinner nearby, plus grab post-show snacks or drinks by the harbor.",
      tip: "Mark this MUST DO to lock in our concert anchor—then we'll stitch your favorite northern & central stops around it!"
    },
    zh: {
      kicker: "本趟核心主場 · 2027/05/02",
      title: "2027/05/02 高雄演唱會主場夜",
      regionLabel: "高雄 · 05/02 鎖定",
      summary: "這趟台灣自駕行的最高潮！2027 年 5 月 2 日高雄演唱會已鎖定，一路往南玩來看演唱會壓軸，或看完再往南／往北繼續玩。",
      drive: "台南出發南下約 50 分鐘",
      bestTime: "2027/05/02 整晚",
      desc: "整趟 4–7 天旅程的核心亮點！開到高雄後把車停好，搭捷運輕鬆進場看演唱會，感受高雄港都夏夜與萬人合唱的熱血氛圍。",
      veg: "演唱會前會先安排吃飽飽的高雄質感蔬食早午餐或早晚餐，散場後還可以去酒吧或夜市續攤。",
      tip: "這張是我們旅程的「鎖定錨點」，其他南北景點都會圍繞這天做最順路的串接。"
    }
  },
  {
    id: "kaohsiung-pier2-bridge",
    region: "south",
    isVeg: false,
    isConcert: false,
    image: "assets/images/kaohsiung-pier2-bridge.jpg",
    en: {
      kicker: "SOUTH · HARBOR ART DISTRICT",
      title: "Pier-2 Art Center & Great Harbor Bridge",
      regionLabel: "Kaohsiung · South",
      summary: "Converted seaside shipping warehouses packed with giant street murals, indie design shops, craft beer, and Taiwan's rotating waterfront bridge.",
      drive: "Yancheng Harbor, Kaohsiung",
      bestTime: "3:00 PM – 8:00 PM",
      desc: "Kaohsiung's sunny, laid-back port vibe often reminds Aussie visitors of home! Stroll past massive outdoor sculptures along the old harbor rail line, watch the Great Harbor Bridge swing open at 3 PM, and grab a cold craft brew by the water.",
      veg: "Pier-2 and nearby Yancheng have stylish vegetarian brunch cafes, artisan gelato, and craft beer taprooms.",
      tip: "Wait for the Great Harbor Bridge daily rotation show at 3:00 PM (and 7:00 PM Fri–Sun)."
    },
    zh: {
      kicker: "南部 · 港灣文創聚落",
      title: "駁二藝術特區 & 大港橋旋轉秀",
      regionLabel: "高雄 · 南部",
      summary: "海港舊倉庫改造的文創藝術特區，滿滿巨型塗鴉牆、獨立設計小店、港邊精釀啤酒與全台首座水平旋轉大港橋。",
      drive: "高雄鹽埕區港邊（周邊停車場充裕）",
      bestTime: "15:00 – 20:00",
      desc: "高雄陽光充足、街道寬闊又有海港氣息，澳洲朋友通常超愛這種放鬆的港都氛圍！沿著臨港線鐵道散步吹海風非常舒服。",
      veg: "駁二大義倉庫群與鹽埕老街有許多質感咖啡廳、手作義式冰淇淋與蔬食友善餐酒館。",
      tip: "大港橋每天下午 15:00（週五至日加開 19:00）會有旋轉開合秀，剛好可以順便拍照。"
    }
  },
  {
    id: "kaohsiung-cijin-island",
    region: "south",
    isVeg: false,
    isConcert: false,
    image: "assets/images/kaohsiung-cijin-island.jpg",
    en: {
      kicker: "SOUTH · ISLAND FERRY & SUNSET",
      title: "Cijin Island Ferry, Black Sand & Lighthouse",
      regionLabel: "Kaohsiung · South",
      summary: "Hop a 5-minute ferry across the harbor to a breezy barrier island—ride electric scooters past black-sand beaches to a cliffside white lighthouse.",
      drive: "5 min ferry from Gushan Ferry Pier",
      bestTime: "4:00 PM – 6:30 PM (Sunset)",
      desc: "Just across the harbor channel from Pier-2, Cijin Island feels like a mini beach getaway. Walk through the Star Tunnel, climb up to the historic Cijin Lighthouse & Fort for panoramic harbor views, and watch giant cargo ships glide past at sunset.",
      veg: "Cijin Old Street has fresh tropical fruit smoothies, grilled corn, sweet potato chips, and cold tofu pudding.",
      tip: "Grab a sunset drink at the cliffside cafe right beside Cijin Lighthouse—the view over Kaohsiung's skyline is unbeatable."
    },
    zh: {
      kicker: "南部 · 離島渡輪夕陽",
      title: "旗津渡輪、黑沙灘 & 高雄燈塔夕陽",
      regionLabel: "高雄 · 南部",
      summary: "花 5 分鐘搭渡輪橫越高雄港來到旗津半島！穿過星空隧道、踏浪黑沙灘，再走上純白高雄燈塔俯瞰整座港灣的絕美日落。",
      drive: "鼓山渡輪站搭船 5 分鐘（離駁二很近）",
      bestTime: "16:00 – 18:30（看夕陽）",
      desc: "離市區超近卻立刻擁有海島度假感！翻新後的高雄燈塔（旗津燈塔）超好拍，黃昏時看著夕陽沉入海平面與港內船隻剪影非常浪漫。",
      veg: "旗津老街有現打木瓜牛奶／熱帶果汁、烤玉米、古早味番薯椪與豆花。",
      tip: "燈塔旁邊就有海景咖啡廳，傍晚坐在戶外露台看整個高雄港與 85 大樓夜景視野無敵。"
    }
  },
  {
    id: "kaohsiung-lotus-dome",
    region: "south",
    isVeg: false,
    isConcert: false,
    image: "assets/images/kaohsiung-lotus-dome.jpg",
    en: {
      kicker: "SOUTH · ICONIC LANDMARKS",
      title: "Lotus Pond Pagodas & Dome of Light",
      regionLabel: "Kaohsiung · South",
      summary: "Enter through a giant dragon's mouth and exit a tiger's jaws for good fortune—plus stand beneath the world's largest glass-art metro dome.",
      drive: "Zuoying Lotus Pond & Formosa Blvd MRT",
      bestTime: "Morning Pagodas + Anytime MRT Dome",
      desc: "Two of Kaohsiung's most photographed icons. At Lotus Pond, walking through the Dragon and Tiger Pagodas in the right order is said to turn bad luck into good luck. Later, step into Formosa Boulevard Station to see the kaleidoscopic Dome of Light.",
      veg: "Ruifeng Night Market is 5 minutes from Lotus Pond—loaded with vegetarian crispy mushrooms, sweet potato balls, and bubble tea.",
      tip: "Remember the rule: enter the Dragon's throat, exit the Tiger's mouth—never the other way around!"
    },
    zh: {
      kicker: "南部 · 高雄視覺地標",
      title: "蓮池潭龍虎塔 & 美麗島光之穹頂",
      regionLabel: "高雄 · 南部",
      summary: "走進巨大龍喉、從虎口出來象徵「消災解厄」的台灣經典地標，搭配世界級彩繪玻璃藝術捷運站「光之穹頂」。",
      drive: "高雄左營蓮池潭（離高鐵與市區都近）",
      bestTime: "上午拍龍虎塔 ＋ 順路看光之穹頂",
      desc: "外國旅客來高雄必訪的兩大視覺地標！龍虎塔色彩鮮豔又充滿東方神話感，而美麗島站的光之穹頂則是全球最美捷運站常客。",
      veg: "蓮池潭旁邊就是超熱鬧的「瑞豐夜市」，裡面素食選擇超多（素食鹽酥雞、臭豆腐、地瓜球、拔絲地瓜應有盡有）。",
      tip: "記得遵守「龍口入、虎口出」的傳統走法，幫 Mitch 祈求這趟旅程一路順風。"
    }
  },
  {
    id: "kaohsiung-foguangshan",
    region: "south",
    isVeg: true,
    isConcert: false,
    image: "assets/images/kaohsiung-foguangshan.jpg",
    en: {
      kicker: "SOUTH · CULTURE & PLANT-BASED",
      title: "Fo Guang Shan Buddha & Vegetarian Dim Sum",
      regionLabel: "Kaohsiung · Veg Eats",
      summary: "Marvel at a 108-meter golden Buddha flanked by 8 towering pagodas—paired with Kaohsiung's renowned vegetarian Hong Kong dim sum or Mottainai Cafe.",
      drive: "35 min northeast of downtown Kaohsiung",
      bestTime: "Morning Monastery + Veggie Dim Sum Lunch",
      desc: "Even for non-religious visitors, the monumental scale and peaceful marble courtyards of Fo Guang Shan Buddha Museum are awe-inspiring. Buddhism also shaped Taiwan's world-class vegetarian dining, making Kaohsiung heaven for plant-based dim sum.",
      veg: "Inside Fo Guang Shan you'll find serene veggie buffets and noodle bowls; back in town, hit Hi-Lai Vegetarian (漢來蔬食) for truffle veggie dumplings or Mottainai Cafe.",
      tip: "Makes a memorable stop either on the drive into Kaohsiung or on the final morning before heading north."
    },
    zh: {
      kicker: "南部 · 文化與頂級蔬食",
      title: "佛光山佛陀紀念館 & 漢來蔬食港點",
      regionLabel: "高雄 · 蔬食",
      summary: "氣勢磅礴的八座寶塔與百米金色大佛，搭配台灣佛教文化孕育出的頂級「漢來蔬食」港式素食點心或 Mottainai 舒食咖啡廳。",
      drive: "高雄市區東北方開車約 35 分鐘",
      bestTime: "上午參觀紀念館 ＋ 午餐吃港式蔬食",
      desc: "即使沒有宗教信仰，佛光山佛陀紀念館的建築尺度與寧靜氛圍也非常震撼。同時也讓 Mitch 體驗台灣如何把素食做得像米其林港點一樣精緻。",
      veg: "素食者的天堂！園區內就有清爽素食餐點，回到市區更推薦「漢來蔬食」的松露素湯包、千層蘿蔔絲酥角，或是溫馨的 Mottainai 蔬食咖啡廳。",
      tip: "很適合安排在開車進高雄的那天上午，或演唱會隔天退房後的悠閒行程。"
    }
  },
  {
    id: "kenting-xiaoliuqiu",
    region: "south",
    isVeg: false,
    isConcert: false,
    image: "assets/images/kenting-xiaoliuqiu.jpg",
    en: {
      kicker: "POST-CONCERT BONUS · TROPICAL SOUTH",
      title: "Kenting Coast or Xiaoliuqiu Sea Turtles",
      regionLabel: "Pingtung · South",
      summary: "Have extra days after the May 2 concert? Drive 1.5 hrs south to tropical Kenting's coral cliffs—or ferry 25 min to snorkel with wild sea turtles at Xiaoliuqiu.",
      drive: "1 hr to Donggang Ferry / 1.5–2 hrs to Kenting",
      bestTime: "1–2 Days Post-Concert",
      desc: "Early May weather in southern Taiwan is pure tropical paradise. Choose between a scenic coastal road trip to Kenting's Eluanbi Lighthouse and White Sand Bay, or hopping over to coral island Xiaoliuqiu where green sea turtles swim right off the beach.",
      veg: "Kenting Street Night Market has vegetarian Thai curries and tropical fruit smoothies; Xiaoliuqiu has several popular indie vegan cafes.",
      tip: "Great option if Mitch stays closer to 7 days and wants beach/snorkeling time after the Kaohsiung concert!"
    },
    zh: {
      kicker: "南部延伸 · 演唱會後加碼",
      title: "墾丁蔚藍海岸 或 小琉球海龜浮潛",
      regionLabel: "屏東 · 南部延伸",
      summary: "如果演唱會後還有 1–2 天空檔，往南開 1.5 小時就能到墾丁看鵝鑾鼻燈塔與白沙灣，或去東港搭船 25 分鐘到小琉球跟海龜一起浮潛。",
      drive: "高雄往南開車約 1 小時（東港）或 1.5–2 小時（墾丁）",
      bestTime: "演唱會後 1–2 天延伸",
      desc: "5 月初南台灣陽光溫暖海水清澈，還沒進入酷暑與颱風季！不管是在墾丁龍磐草原看太平洋海崖，還是去小琉球看滿潮綠蠵龜都非常療癒。",
      veg: "墾丁大街有泰式素食料理與現打熱帶果汁；小琉球島上近年也開了好幾間受潛水客歡迎的質感蔬食小店。",
      tip: "若你們決定排滿 6–7 天，把這裡當作演唱會後的輕鬆海邊收尾非常完美。"
    }
  }
];
