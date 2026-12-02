
function doGet(e) {
  const params = (e && e.parameter) || {};

  // ---------- PWA assets (manifest & service worker), lihat PwaAssets.gs ----------
  if (params.type === "manifest") {
    return ContentService.createTextOutput(buildManifest_()).setMimeType(ContentService.MimeType.JSON);
  }
  if (params.type === "sw") {
    return ContentService.createTextOutput(buildServiceWorker_()).setMimeType(ContentService.MimeType.JAVASCRIPT);
  }

  const page = params.page;
  const templateName = page === "admin" ? "admin" : "Index";
  var template = HtmlService.createTemplateFromFile(templateName);

  if (page === "admin") {
    template.appleTouchIconDataUri = "data:image/png;base64," + ICON_192_B64;
  }

  var output = template.evaluate();
  output.addMetaTag("viewport", "width=device-width, initial-scale=1");
  output.setTitle(page === "admin" ? "Ponti AI — Admin" : "Ponti Data ID");
  output.setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);

  return output;
}

// Dipakai di dalam template HTML: <?!= include('NamaFile'); ?>
function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}

// ====================================================================
// REVIEWS (tidak diubah — persis seperti kode asli kamu)
// ====================================================================

function getReviewsFromSheet() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Review");
  if (!sheet) return []; // sheet belum ada — jangan sampai baca .getDataRange() dari null

  const data = sheet.getDataRange().getValues();
  if (!data || data.length < 2) return []; // cuma ada header atau benar-benar kosong

  const reviews = [];
  for (let i = 1; i < data.length; i++) {
    if (data[i][4]) {
      reviews.push({
        name: data[i][3] || "Anonymous",
        rating: parseInt(data[i][2]) || 5,
        comment: data[i][4],
        role: "Client",
      });
    }
  }
  return reviews;
}
