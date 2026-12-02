const SHEET_NAME = "دیدگاه‌ها";

function setup() {
  const props = PropertiesService.getScriptProperties();
  let id = props.getProperty("SPREADSHEET_ID");
  let ss;
  if (id) {
    ss = SpreadsheetApp.openById(id);
  } else {
    ss = SpreadsheetApp.create("مدیریت دیدگاه‌های سایت صدای دیدگاه");
    id = ss.getId();
    props.setProperty("SPREADSHEET_ID", id);
  }
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(["زمان ثبت", "نام نمایشی", "متن دیدگاه", "وضعیت"]);
  }
  Logger.log("Private management sheet: " + ss.getUrl());
}

function doPost(e) {
  try {
    const name = (e && e.parameter && e.parameter.name || "بازدیدکننده").toString().trim().slice(0, 40);
    const message = (e && e.parameter && e.parameter.message || "").toString().trim().slice(0, 1500);
    if (!message) return ContentService.createTextOutput("پیام خالی است.");
    const id = PropertiesService.getScriptProperties().getProperty("SPREADSHEET_ID");
    if (!id) throw new Error("ابتدا تابع setup را اجرا کنید.");
    const ss = SpreadsheetApp.openById(id);
    const sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    sheet.appendRow([new Date(), name || "بازدیدکننده", message, "جدید"]);
    return ContentService.createTextOutput("ثبت شد.");
  } catch (err) {
    return ContentService.createTextOutput("خطا: " + err.message);
  }
}
