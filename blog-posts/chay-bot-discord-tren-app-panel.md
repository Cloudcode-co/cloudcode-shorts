---
title: "Chạy bot Discord 24/7 trên App Panel của CloudCode"
slug: chay-bot-discord-tren-app-panel
description: "Tải code bot lên App Panel, đặt token an toàn, bấm Start và đọc log khi bot lỗi. Áp dụng cho bot Node.js, Python và cả game server."
date: 2026-12-14
lang: vi
tags: [huong-dan, bot-discord, app-panel]
---

App Panel là bảng điều khiển trên web để chạy bot và game server. Bạn không cần biết Linux, chỉ cần có code bot chạy được trên máy mình.

## Trước khi bắt đầu

- Một server host bot (gói App.Free miễn phí là đủ để thử). Chưa có thì xem [Đăng ký, nạp tiền và tạo server](/blog/dang-ky-nap-tien-va-tao-server).
- Code bot đã chạy được trên máy bạn.
- Token bot lấy ở Discord Developer Portal.

## 1. Mở server trong panel

Đăng nhập trang quản lý, chọn server vừa tạo để mở App Panel. Bạn sẽ thấy các mục chính:

- **Console:** nút Start, Stop, Restart và log chạy trực tiếp.
- **Files:** tải file lên, giải nén, sửa file ngay trên web.
- **Startup:** file chạy chính và các biến cấu hình.
- **Network:** các cổng được cấp cho server.
- **Databases, Schedules, Backups:** database, lịch chạy tự động và sao lưu, tùy gói.

## 2. Tải code lên

1. Nén thư mục bot thành file .zip. **Bỏ thư mục node_modules hoặc venv ra**, nén cả vào chỉ làm file nặng và dễ lỗi.
2. Vào **Files**, bấm Upload, chọn file .zip.
3. Bấm vào file .zip vừa tải, chọn Unarchive để giải nén.
4. Kiểm tra file package.json (Node.js) hoặc requirements.txt (Python) nằm ở thư mục gốc, không nằm trong một thư mục con.

## 3. Đặt token an toàn

Đừng dán token thẳng vào code. Tạo file .env trong Files:

```
DISCORD_TOKEN=token-của-bạn
```

rồi trong code đọc token từ biến môi trường. Nếu ai đó xem được code của bạn, họ vẫn không lấy được token.

## 4. Chọn file chạy chính

Vào **Startup**, sửa ô file chạy chính cho đúng với bot của bạn, ví dụ index.js hoặc main.py.

## 5. Bấm Start và đọc log

Vào **Console** và bấm Start. Nếu bot báo online trên Discord là xong. Bot sẽ chạy 24/7 kể cả khi bạn tắt máy.

Một số lỗi hay gặp:

- **Cannot find module / ModuleNotFoundError:** thiếu thư viện. Kiểm tra package.json hoặc requirements.txt có đủ thư viện và nằm ở thư mục gốc.
- **Used disallowed intents:** bật Message Content Intent hoặc Server Members Intent trong Discord Developer Portal.
- **Bot tắt sau vài phút, log báo hết bộ nhớ:** bot dùng nhiều RAM hơn gói. Nâng lên App.Tiny (1 GB RAM).
- **An invalid token was provided:** token sai hoặc đã bị reset. Lấy token mới và sửa file .env.

## Game server cũng làm tương tự

Game server chạy trên cùng App Panel. Khác biệt là lúc tạo bạn chọn game và phiên bản, panel tự tải server game về. Bạn chỉ cần bấm Start, lấy địa chỉ và cổng ở mục **Network** rồi gửi cho bạn bè. Muốn thêm plugin hay mod thì tải vào thư mục plugins hoặc mods trong **Files**.

Cần hỗ trợ? Nhắn CloudCode trên Discord hoặc Fanpage kèm ảnh chụp log.
