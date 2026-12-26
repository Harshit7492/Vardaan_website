function doGet() {
  return ContentService.createTextOutput(
    JSON.stringify({ success: true, message: "Web app is running" })
  ).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const params = e && e.parameter ? e.parameter : {};
  const token = String(params._token || "");

  try {
    if (!e || !e.parameter) {
      throw new Error("No form data received");
    }

    const requiredFields = [
      "fullname",
      "email",
      "phone",
      "subject",
      "message",
      "type",
    ];

    if (requiredFields.some((field) => !String(params[field] || "").trim())) {
      throw new Error("Please provide all required fields");
    }

    if (!["Enquiry", "Complaint"].includes(params.type)) {
      throw new Error("Invalid message type");
    }

    const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    if (!spreadsheet) {
      throw new Error("Active spreadsheet not found");
    }

    const sheet = spreadsheet.getSheetByName("ContactResponses");
    if (!sheet) {
      throw new Error("ContactResponses sheet not found");
    }

    sheet.appendRow([
      new Date(),
      params.fullname,
      params.email,
      params.phone,
      params.subject,
      params.message,
      params.type,
    ]);

    return postMessageResponse(token, true, "Data saved successfully");
  } catch (error) {
    const message =
      error && typeof error.message === "string"
        ? error.message
        : "Unable to save your message";
    return postMessageResponse(token, false, message);
  }
}

function postMessageResponse(token, success, message) {
  const response = {
    type: "contact-form-result",
    token: String(token || ""),
    success: Boolean(success),
    message: String(message || ""),
  };
  const payload = JSON.stringify(response).replace(/</g, "\\u003c");
  const html =
    "<!doctype html><html><body><script>" +
    "window.top.postMessage(" +
    payload +
    ', "*");' +
    "</script></body></html>";

  return HtmlService.createHtmlOutput(html).setXFrameOptionsMode(
    HtmlService.XFrameOptionsMode.ALLOWALL
  );
}
