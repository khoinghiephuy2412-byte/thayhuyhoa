# Hướng dẫn kích hoạt theo dõi tiến độ toàn lớp (Google Sheet miễn phí)

Trang học sinh (`./`) và trang giáo viên (`./?gv=1`, mã PIN mặc định `2412`) đã dựng sẵn giao diện đồng bộ và chấm điểm tự động. Để tiến độ của học sinh từ điện thoại/máy tính cá nhân tự động đổ về bảng theo dõi của thầy theo thời gian thực:

1. Mở [Google Sheets](https://sheets.new) → menu **Tiện ích mở rộng (Extensions)** → **Apps Script**.
2. Dán toàn bộ nội dung file `google-apps-script.js` vào `Code.gs` rồi bấm **Lưu**.
3. Chọn **Triển khai (Deploy)** → **Tạo mới (New deployment)** → Loại: **Ứng dụng web (Web app)**:
   - **Thực thi dưới danh nghĩa:** Tôi (`Me`)
   - **Người có quyền truy cập:** Bất kỳ ai (`Anyone`)
4. Sao chép đường link Web App (`/exec`), mở trang giáo viên `?gv=1` (PIN `2412`) → dán link vào khung **Kết nối Google Sheet** (hoặc điền sẵn vào `trackerUrl` trong `config.js`).
5. Dùng nút **Tạo link gửi học sinh đã gắn kết nối** (hoặc gửi link gốc nếu đã điền vào `config.js`) để mọi học sinh bấm vào là tự đồng bộ tiến độ ngay lập tức.
