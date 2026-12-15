/**
 * Google Apps Script — Đồng bộ tiến độ Ôn tập Hóa học 12 (THPT Văn Hiến)
 * Cài đặt trong 60 giây:
 * 1. Mở Google Sheet bất kỳ (hoặc tạo mới tại sheet.new) -> Tiện ích mở rộng -> Apps Script.
 * 2. Xóa mã mặc định, dán toàn bộ file này vào Code.gs và Lưu.
 * 3. Triển khai -> Triển khai mới -> Loại: Ứng dụng web (Web app):
 *    - Thực thi dưới danh nghĩa: Tôi (Me)
 *    - Người có quyền truy cập: Bất kỳ ai (Anyone)
 * 4. Sao chép URL Web App (/exec) và dán vào ô Kết nối trong trang ?gv=1 (hoặc config.js).
 */
const SHEET_NAME = "TienDo_Hoa12_VanHien";
const TEACHER_PIN = "2412";

const HEADERS = [
  "studentId",
  "Họ và tên",
  "Lớp",
  "Số câu đã làm",
  "Tổng số câu",
  "Tiến độ (%)",
  "TN đúng (/108)",
  "Đúng-Sai (/80 ý)",
  "TLN đúng (/36)",
  "Tự luận nắm (/4)",
  "Lượt xem giải",
  "Độ chính xác (%)",
  "Điểm thi thử cao nhất",
  "Trạng thái",
  "Cập nhật lúc",
  "Chi tiết JSON"
];

function getOrCreateSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold").setBackground("#e2e8f0");
    sheet.setFrozenRows(1);
  } else if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
  }
  return sheet;
}

function jsonOut_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000);
    const raw = (e && e.postData && e.postData.contents) ? e.postData.contents : "{}";
    const data = JSON.parse(raw);
    if (!data || !data.studentId) {
      return jsonOut_({ ok: false, error: "missing studentId" });
    }

    const sheet = getOrCreateSheet_();
    const lastRow = sheet.getLastRow();
    let targetRow = -1;

    if (lastRow >= 2) {
      const ids = sheet.getRange(2, 1, lastRow - 1, 1).getValues();
      for (let i = 0; i < ids.length; i++) {
        if (String(ids[i][0]) === String(data.studentId)) {
          targetRow = i + 2;
          break;
        }
      }
    }

    const done = Number(data.done || 0);
    const total = Number(data.total || 168);
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;
    const detailObj = {
      topicStats: data.topicStats || {},
      wrongIds: data.wrongIds || [],
      essaySamples: data.essaySamples || {},
      lastActive: Number(data.lastActive || Date.now()),
      appId: data.appId || "hoa12-van-hien-2627"
    };

    const rowValues = [
      String(data.studentId),
      String(data.name || "Chưa nhập tên"),
      String(data.klass || ""),
      done,
      total,
      pct,
      Number(data.mcqOk || 0),
      Number(data.tfOk || 0),
      Number(data.shortOk || 0),
      Number(data.essayOk || 0),
      Number(data.solOpenedCount || 0),
      Number(data.accuracy || 0),
      data.examBest !== undefined && data.examBest !== null ? data.examBest : "",
      String(data.status || "Đang làm"),
      new Date().toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" }),
      JSON.stringify(detailObj)
    ];

    if (targetRow > 0) {
      sheet.getRange(targetRow, 1, 1, HEADERS.length).setValues([rowValues]);
    } else {
      sheet.appendRow(rowValues);
    }

    return jsonOut_({ ok: true, updatedAt: Date.now() });
  } catch (err) {
    return jsonOut_({ ok: false, error: String(err) });
  } finally {
    try { lock.releaseLock(); } catch (_) {}
  }
}

function doGet(e) {
  try {
    const params = (e && e.parameter) ? e.parameter : {};
    if (params.action === "ping") {
      return jsonOut_({ ok: true, service: SHEET_NAME });
    }
    if (params.pin !== TEACHER_PIN) {
      return jsonOut_({ ok: false, error: "Invalid teacher PIN" });
    }
    const sheet = getOrCreateSheet_();
    const lastRow = sheet.getLastRow();
    const rows = [];
    if (lastRow >= 2) {
      const vals = sheet.getRange(2, 1, lastRow - 1, HEADERS.length).getValues();
      for (let i = 0; i < vals.length; i++) {
        const r = vals[i];
        let detail = {};
        try { detail = JSON.parse(r[15] || "{}"); } catch (_) {}
        rows.push({
          studentId: String(r[0]),
          name: String(r[1]),
          klass: String(r[2]),
          done: Number(r[3] || 0),
          total: Number(r[4] || 168),
          pct: Number(r[5] || 0),
          mcqOk: Number(r[6] || 0),
          tfOk: Number(r[7] || 0),
          shortOk: Number(r[8] || 0),
          essayOk: Number(r[9] || 0),
          solOpenedCount: Number(r[10] || 0),
          accuracy: Number(r[11] || 0),
          examBest: r[12] === "" ? null : Number(r[12]),
          status: String(r[13] || ""),
          updatedText: String(r[14] || ""),
          topicStats: detail.topicStats || {},
          wrongIds: detail.wrongIds || [],
          essaySamples: detail.essaySamples || {},
          lastActive: Number(detail.lastActive || 0)
        });
      }
    }
    return jsonOut_({ ok: true, count: rows.length, students: rows });
  } catch (err) {
    return jsonOut_({ ok: false, error: String(err) });
  }
}
