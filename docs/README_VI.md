<div align="center">
  <img src="../assets/logo.svg" width="80" height="80" alt="Agy Monitor Logo" />
  <h1>Agy Monitor (Tiếng Việt)</h1>
  <p><strong>Bảng điều khiển Giám sát Telemetry, Dự báo Đường băng Quota &amp; Quản trị Phiên chuẩn MCP App chính thống cho Google Antigravity 2.0</strong></p>
  <p><a href="../README.md">English</a> · <strong>Tiếng Việt</strong> · <a href="../INSTALL_AGENT.md">Hướng dẫn cho Agent</a></p>
</div>

---

## Giới thiệu

**Agy Monitor** (`agy-monitor`) là plugin theo dõi token, hoạch định hạn mức đa hồ sơ và quản lý phiên làm việc dành cho **Google Antigravity 2.0**, được xây dựng trên chuẩn **MCP Apps (`@modelcontextprotocol/ext-apps`)** chính thức.

- **An toàn tuyệt đối 100% (`Read-only`):** Không khởi động lại Antigravity kèm cổng gỡ lỗi `--remote-debugging-port` (CDP), không sửa `config.json`, không đọc hay tráo khóa trong macOS Keychain / Windows Credential Manager.
- **Siêu nhẹ (`0% CPU` & `0 MB RAM` khi đóng bảng):** Hoạt động theo cơ chế *Lazy-load* — chỉ đọc nhật ký khi bạn mở bảng điều khiển.
- **Đa nền tảng & Song ngữ:** Chạy mượt trên **macOS, Windows, Linux**, tự đồng bộ giao diện **Sáng / Tối (`Light` / `Dark`)** và chuyển đổi tức thì **Anh / Việt (`EN` / `VI`)**.

---

## Cài đặt nhanh trong 1 câu lệnh

### Cách 1: Nhờ chính Antigravity tự cài đặt (Khuyên dùng)
Dán câu lệnh sau vào ô chat của Antigravity trên bất kỳ máy nào (macOS, Windows hoặc qua Remote Control):

> Hãy cài đặt Agy Monitor từ https://github.com/duongbirken2510/agy-monitor . Đọc trước `INSTALL_AGENT.md` rồi chạy trình cài đặt tương ứng hệ điều hành (`install.ps1` trên Windows hoặc `install.sh` trên macOS/Linux). Không đóng ứng dụng đang chạy và không chỉnh sửa `config.json`.

### Cách 2: Cài qua PowerShell / Terminal
- **Windows (PowerShell):**
  ```powershell
  $tmp = "$env:TEMP\agy-monitor-install"; if (Test-Path $tmp) { Remove-Item -Recurse -Force $tmp }; git clone --depth 1 https://github.com/duongbirken2510/agy-monitor.git $tmp; powershell -NoProfile -ExecutionPolicy Bypass -File "$tmp\install.ps1"; Remove-Item -Recurse -Force $tmp
  ```
- **macOS / Linux:**
  ```bash
  tmp="$(mktemp -d)" && git clone --depth 1 https://github.com/duongbirken2510/agy-monitor.git "$tmp" && sh "$tmp/install.sh" && rm -rf "$tmp"
  ```

---

## 8 Nhóm Tính năng Chính (`v1.3.0`)

1. **Dự báo Đường băng Quota & Cảnh báo Sớm trước 10 phút:** Tự động kiểm tra mỗi 60 giây khi mở bảng, bật **Thanh cảnh báo đỏ khẩn cấp + Chuông báo nhẹ** ngay khi tài khoản còn `<= 10 phút` (tùy chỉnh được) trước khi cạn trần 5H, đồng thời gợi ý tài khoản dự phòng còn nhiều quota nhất.
2. **Nút Chuyển đổi Tài khoản Nhanh (`⇄ Chuyển TK`) & Bảng Đa hồ sơ:** Đặt ngay trên thanh Header và từng dòng tài khoản — bấm 1 chạm tự chuyển hồ sơ theo dõi, **tự động chép sẵn Email vào Clipboard** để đăng nhập nhanh và mở thẳng tab **Cloud Remote (`/u/0`, `/u/1`, `/u/2`...)** không cần đăng xuất App.
3. **Bác sĩ Ngữ cảnh (`Context Doctor`):** Tự động điểm mặt các phiên phình Context (`>= 120K`) hoặc rớt cache liên tục, gợi ý `/compact` hoặc rẽ nhánh phiên sạch 1 chạm.
4. **Xếp hạng Tiêu thụ theo Dự án (`Project Breakdown`):** Tự nhận diện thư mục dự án trên cả macOS lẫn Windows (`C:\`, `D:\`, `E:\`) để tổng hợp số phiên, token, tỉ lệ trúng cache và chi phí.
5. **Cây Phả hệ Subagent & `/swarm`:** Nối cha–con (`invoke_subagent` / worker) để xem chi phí từng nhánh tác nhân phụ.
6. **Tách riêng Gemini API ngoài (`AQ.` Key / `gemini-api` CLI):** Đếm riêng các lệnh tạo Ảnh, Video, Nhạc, TTS gọi qua khóa API ngoài (tự động che khóa bí mật).
7. **Chấm điểm Model Thực chiến (`0–100`) & Nhật ký từng Request:** Đánh giá tốc độ `tok/s`, tỉ lệ trúng cache và chi phí trung bình trên mỗi lượt hỏi.
8. **Tìm kiếm Toàn văn, Quản trị Phiên hàng loạt, Xuất Markdown (`.md`) & Đồng bộ Đa máy:** Gắn sao ⭐, ghim 📌, đổi tên, gắn nhãn 🏷, lưu trữ `Archive`, xuất `.md` và gộp biểu đồ nhiệt 53 tuần qua iCloud Drive / Google Drive an toàn quyền riêng tư.

---

## Giấy phép

Phát hành theo giấy phép mã nguồn mở [MIT License](../LICENSE).
