// Google Apps Script — Dr. Zarifa — Gammamed Plus CRM (2026)
// 1. Yangi Google Sheet yarating va nomini "Dr. Zarifa — Gammamed Plus CRM (2026)" qilib qo'ying.
// 2. Extensions -> Apps Script bo'limiga ushbu kodni joylashtiring.
// 3. Bir marta `setupCRMSheet` funksiyasini ishga tushiring (11 ta ustun sarlavhasini yaratadi).
// 4. Deploy -> New deployment -> Web app:
//    - Execute as: Me
//    - Who has access: Anyone
// 5. Olingan Web App URL ni .env faylidagi GOOGLE_SHEET_WEBHOOK_URL ga kiriting.

const SHEET_TITLE = "Dr. Zarifa — Gammamed Plus CRM (2026)";
const HEADERS = [
  "ID",
  "Sana va Vaqt",
  "Ism",
  "Telefon raqam",
  "Muammo turi",
  "Instagram",
  "Operator",
  "Qo‘ng‘iroq holati",
  "Qabul vaqti",
  "Klinikaga keldimi?",
  "Izoh"
];

function getOrCreateSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  if (ss.getName() !== SHEET_TITLE) {
    ss.rename(SHEET_TITLE);
  }
  let sheet = ss.getSheets()[0];
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    const headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
    headerRange
      .setFontWeight("bold")
      .setBackground("#1F4E79")
      .setFontColor("#FFFFFF")
      .setHorizontalAlignment("center");
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function setupCRMSheet() {
  const sheet = getOrCreateSheet_();
  sheet.autoResizeColumns(1, HEADERS.length);
}

function doPost(e) {
  try {
    const sheet = getOrCreateSheet_();
    const data = JSON.parse(e.postData.contents || "{}");

    const row = [
      data.id || "",
      data.date || Utilities.formatDate(new Date(), "Asia/Tashkent", "dd.MM.yyyy HH:mm"),
      data.patient_name || data.name || "",
      data.phone_number || data.phone || "",
      data.service || data.problem || "",
      data.instagram || data.username || "",
      data.operator || "",
      data.call_status || data.status || "Yangi",
      data.appointment_time || "",
      data.visited_clinic || "",
      data.notes || data.source || ""
    ];

    sheet.appendRow(row);

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true, id: data.id || null }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
