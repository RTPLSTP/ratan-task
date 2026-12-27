const TABS = {
  items: ["Item_Master", ["Item ID", "Item Name", "Size", "Fabric", "Style / Design No.", "Code", "Unit", "Remarks", "Status"]],
  orders: ["Order_Master", ["Order No.", "Buyer", "Item ID", "Unique Key", "Order Qty", "Priority", "Due Date", "Remarks", "Status"]],
  sam: ["SAM_Master", ["Item ID", "Dept / Stage", "SAM (Min/Pc)", "Remarks"]],
  depts: ["Dept_Master", ["Dept ID", "Main Dept", "Sub-Part", "Rollout"]],
  team: ["Team_Master", ["Worker ID", "Worker Name", "Main Dept", "Allowed Sub-Parts", "Remarks", "Status"]],
  logs: ["Task_Logs", ["Log ID", "Batch ID", "Date", "Worker", "Dept / Stage", "Order No.", "Item ID", "Work Mins", "Pass Qty", "Alter Qty", "Defect Qty", "Defect Reason", "Remarks", "Entered By"]],
  users: ["Users_Settings", ["Username", "PIN", "Role", "Allowed Depts", "Setting Key", "Setting Value"]]
};

function setupSheets() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  Object.keys(TABS).forEach(key => {
    const [name, headers] = TABS[key];
    let sh = ss.getSheetByName(name);
    if (!sh) sh = ss.insertSheet(name);
    if (sh.getLastRow() === 0) sh.appendRow(headers);
  });
}

function readSheet(name) {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(name);
  if (!sh || sh.getLastRow() < 2) return [];
  const data = sh.getDataRange().getValues();
  const headers = data[0];
  return data.slice(1).map(row => {
    const obj = {};
    headers.forEach((h, i) => obj[h] = row[i] === undefined ? "" : String(row[i]));
    return obj;
  });
}

function doGet() {
  try {
    setupSheets();
    const out = { ok: true, ts: new Date().toISOString(), data: {} };
    Object.keys(TABS).forEach(k => out.data[k] = readSheet(TABS[k][0]));
    return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: err.message })).setMimeType(ContentService.MimeType.JSON);
  }
}

function doPost(e) {
  try {
    setupSheets();
    const body = JSON.parse(e.postData.contents || "{}");
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    if (body.action === "append" && TABS[body.tab]) {
      const [name, headers] = TABS[body.tab];
      const sh = ss.getSheetByName(name);
      const rows = Array.isArray(body.rows) ? body.rows : [body.row];
      rows.forEach(r => {
        if (!r) return;
        sh.appendRow(headers.map(h => r[h] !== undefined ? r[h] : ""));
      });
      return ContentService.createTextOutput(JSON.stringify({ ok: true, added: rows.length })).setMimeType(ContentService.MimeType.JSON);
    }
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: "Invalid action" })).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: err.message })).setMimeType(ContentService.MimeType.JSON);
  }
}
