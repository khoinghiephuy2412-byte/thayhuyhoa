/**
 * Google Apps Script — Theo dõi tiến độ Game Ôn tập Hóa 10 (HK I 2026–2027)
 * Cài đặt: sheet.new -> Tiện ích mở rộng -> Apps Script -> dán mã -> Triển khai Ứng dụng web (Anyone).
 */
const SHEET_NAME = "TienDo_GameHoa10_HK1";
const TEACHER_PIN = "2412";

const HEADERS = [
  "studentId",
  "Họ và tên",
  "Lớp",
  "Avatar",
  "XP",
  "Cấp bậc",
  "Câu hoàn thành",
  "Tổng số câu",
  "Tiến độ (%)",
  "Combo cao nhất",
  "Điểm Đấu trường",
  "Boss đã hạ (/11)",
  "Độ chính xác (%)",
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
    const total = Number(data.total || 61);
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;
    const detail = {
      stageStats: data.stageStats || {},
      wrongIds: data.wrongIds || [],
      lastActive: Number(data.lastActive || Date.now()),
      appId: data.appId || "game-hoa10-hk1-2627"
    };

    const row = [
      String(data.studentId),
      String(data.name || "Chưa nhập tên"),
      String(data.klass || ""),
      String(data.avatar || "🧪"),
      Number(data.xp || 0),
      String(data.rankTitle || "Tập Sự"),
      done,
      total,
      pct,
      Number(data.bestCombo || 0),
      Number(data.arenaBest || 0),
      Number(data.bossesDefeated || 0),
      Number(data.accuracy || 0),
      String(data.status || "Đang chơi"),
      new Date().toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" }),
      JSON.stringify(detail)
    ];

    if (targetRow > 0) {
      sheet.getRange(targetRow, 1, 1, HEADERS.length).setValues([row]);
    } else {
      sheet.appendRow(row);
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
          avatar: String(r[3]),
          xp: Number(r[4] || 0),
          rankTitle: String(r[5] || ""),
          done: Number(r[6] || 0),
          total: Number(r[7] || 61),
          pct: Number(r[8] || 0),
          bestCombo: Number(r[9] || 0),
          arenaBest: Number(r[10] || 0),
          bossesDefeated: Number(r[11] || 0),
          accuracy: Number(r[12] || 0),
          status: String(r[13] || ""),
          updatedText: String(r[14] || ""),
          stageStats: detail.stageStats || {},
          wrongIds: detail.wrongIds || [],
          lastActive: Number(detail.lastActive || 0)
        });
      }
    }
    return jsonOut_({ ok: true, count: rows.length, students: rows });
  } catch (err) {
    return jsonOut_({ ok: false, error: String(err) });
  }
}
