// Bound to the reply spreadsheet. Deploy as a web app: execute as "Me", access "Anyone".
function doPost(e) {
  var data = JSON.parse(e.postData.contents);
  var lists = [data.must, data.liked, data.skipped].map(function (list) {
    return (Array.isArray(list) ? list : []).slice(0, 100);
  });
  var cell = function (list) {
    var text = list.join('\n').slice(0, 5000);
    // keep the sheet from treating visitor input as a formula
    return /^[=+\-@]/.test(text) ? "'" + text : text;
  };
  var time = Utilities.formatDate(new Date(), 'Asia/Taipei', 'yyyy-MM-dd HH:mm:ss');
  SpreadsheetApp.getActiveSpreadsheet().getSheets()[0].appendRow([
    time,
    cell(lists[0]),
    cell(lists[1]),
    cell(lists[2]),
    lists[0].length,
    lists[1].length,
    lists[2].length,
    data.lang === 'zh' ? 'zh' : 'en',
  ]);
  return ContentService.createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}
