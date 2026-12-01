function doGet() {
  return HtmlService.createHtmlOutputFromFile('index')
    .setTitle('정원형 | 개발자 포트폴리오')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}
