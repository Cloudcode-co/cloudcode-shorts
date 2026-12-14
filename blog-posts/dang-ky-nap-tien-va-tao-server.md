---
title: "Đăng ký, nạp tiền và tạo server đầu tiên ở CloudCode"
slug: dang-ky-nap-tien-va-tao-server
description: "Các bước từ lúc tạo tài khoản đến khi có server chạy: nạp số dư bằng VietQR hoặc thẻ, chọn gói, deploy, và nhận gói bot miễn phí."
date: 2026-12-14
lang: vi
tags: [huong-dan, nguoi-moi, thanh-toan]
---

CloudCode tính tiền theo số dư: bạn nạp tiền vào tài khoản trước, rồi mỗi tháng server tự trừ tiền từ số dư đó. Không cần thẻ quốc tế, không ký hợp đồng.

## 1. Tạo tài khoản

Vào trang [Đăng ký](/register), điền email và mật khẩu. Nên dùng email bạn hay đọc, vì thông báo gia hạn và hóa đơn đều gửi về đó.

## 2. Thử ngay với gói miễn phí

Nếu bạn chỉ muốn chạy thử một bot nhỏ, chọn gói **App.Free** ở trang [Bảng giá](/plans) và bấm "Claim free server". Mỗi tài khoản được một server miễn phí, không cần nạp tiền.

## 3. Nạp tiền vào số dư

Trong trang quản lý tài khoản, chọn nạp tiền. CloudCode nhận:

- **VietQR:** quét mã bằng app ngân hàng bất kỳ, tiền vào số dư sau vài giây đến vài phút.
- **Thẻ:** thanh toán bằng thẻ ngân hàng.

Số dư chỉ dùng để mua dịch vụ, không rút ra tiền mặt và không chuyển sang tài khoản khác được.

## 4. Chọn gói và tạo server

1. Vào [Bảng giá](/plans) cho host bot và game server, hoặc trang [VPS](/vps) cho VPS.
2. Bấm "Deploy now" hoặc "Configure & deploy" ở gói bạn chọn.
3. Chọn vị trí đặt máy và loại ứng dụng (ví dụ Node.js, Python, Minecraft Paper). Với VPS thì chọn hệ điều hành và kiểu mạng NAT hoặc IPv6.
4. Xác nhận. Tiền tháng đầu được trừ từ số dư và server được tạo ngay.

Chưa chắc nên chọn gói nào? Đọc bài [Bot, VPS hay game server](/blog/chon-goi-bot-vps-hay-game-server) trước khi mua.

## 5. Gia hạn và hủy

Mỗi tháng server tự gia hạn nếu số dư đủ. Muốn dừng thì tắt gia hạn trong trang quản lý bất cứ lúc nào. Nếu số dư không đủ, server bị tạm dừng và dữ liệu được giữ thêm một thời gian trước khi xóa hẳn, nên nhớ nạp kịp.

## Mua nhầm thì sao

Bạn có thể yêu cầu hoàn tiền trong 24 giờ kể từ lúc thanh toán. Tiền về lại số dư để bạn mua gói đúng. Nhắn hỗ trợ trên Discord hoặc Fanpage kèm email tài khoản và mã giao dịch.

## Bước tiếp theo

- Thuê host bot hoặc game server: xem [Chạy bot Discord trên App Panel](/blog/chay-bot-discord-tren-app-panel).
- Thuê VPS: xem [SSH vào VPS NAT và IPv6](/blog/ssh-vao-vps-nat-va-ipv6).
