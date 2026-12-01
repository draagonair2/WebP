function doGet() {
  return HtmlService.createHtmlOutputFromFile('index')
    .setTitle('11월 25일 저녁 신청 받기')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

function saveData(name, food, message) {
  const sheet = SpreadsheetApp
    .getActiveSpreadsheet()
    .getSheets()[0];

  sheet.appendRow([name, food, message]);

  return '답장 감사합니다.';
}
