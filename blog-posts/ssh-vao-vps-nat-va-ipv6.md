---
title: "SSH vào VPS NAT và IPv6 ở CloudCode (và Remote Desktop cho Windows)"
slug: ssh-vao-vps-nat-va-ipv6
description: "Cách đăng nhập VPS NAT qua cổng riêng, VPS IPv6 khi mạng nhà chưa có IPv6, mở thêm cổng cho web hay bot, và vào VPS Windows bằng Remote Desktop."
date: 2026-12-14
lang: vi
tags: [huong-dan, vps, ssh, nat, ipv6]
---

VPS ở CloudCode có hai kiểu mạng: NAT và IPv6. Cách đăng nhập hơi khác nhau, và đây là lý do nhiều bạn mới báo "không SSH được". Bài này chỉ đúng lệnh cho từng kiểu.

Thông tin đăng nhập (địa chỉ, cổng, mật khẩu root) có trong email bàn giao và trang quản lý server.

## VPS NAT: đăng nhập qua cổng riêng

Với NAT, nhiều VPS dùng chung một IPv4 công khai. Máy của bạn được cấp vài cổng riêng, nằm trong dải 30.000 đến 59.999.

- **Cổng đầu tiên** được nối vào cổng 22 (SSH) bên trong máy, hoặc 3389 (Remote Desktop) nếu là Windows.
- **Các cổng còn lại** giữ nguyên số bên trong. Ví dụ bạn được cấp cổng 31005 thì trong máy, ứng dụng cũng phải nghe ở cổng 31005.

Lệnh SSH (thay số cổng và IP của bạn):

```
ssh -p <cổng-đầu-tiên> root@<IPv4-dùng-chung>
```

Ví dụ trên Windows: mở PowerShell hoặc Terminal rồi gõ đúng lệnh trên, Windows 10 và 11 đã có sẵn SSH.

### Chạy web hay API trên VPS NAT

Vì cổng 80 và 443 không dành riêng cho bạn, có hai cách:

1. Cho ứng dụng nghe ở một trong các cổng được cấp (ví dụ 31005), rồi truy cập bằng IP:31005.
2. Dùng Cloudflare Tunnel để có tên miền và HTTPS mà không cần mở cổng 80/443.

Nhớ mở cổng trong tường lửa của máy (ufw allow 31005/tcp) nếu bạn có bật ufw.

## VPS IPv6: có địa chỉ riêng

VPS IPv6 có một địa chỉ IPv6 công khai của riêng nó. Nếu mạng của bạn có IPv6:

```
ssh root@<địa-chỉ-IPv6>
```

Nếu bạn gặp lỗi **"Network is unreachable"** hoặc kết nối mãi không vào, tức là mạng nhà hoặc 4G của bạn chưa có IPv6. Nhiều nhà mạng ở Việt Nam chưa bật sẵn. Khi đó bạn có thể:

- Bật IPv6 trong cài đặt modem nếu nhà mạng hỗ trợ.
- Dùng một máy hoặc mạng khác có IPv6 (nhiều mạng 4G đã có).
- Dùng Cloudflare Tunnel để người dùng chỉ có IPv4 vẫn vào được dịch vụ trên VPS.

Lưu ý: ở một số vị trí, IPv6 đến từ đường mạng của nhà mạng và có thể đổi nếu nhà mạng đổi dải địa chỉ.

## VPS Windows: dùng Remote Desktop

1. Trên Windows, mở **Remote Desktop Connection** (gõ mstsc trong Start). Trên macOS hoặc điện thoại, cài app Windows App của Microsoft.
2. Ô Computer nhập: `<IPv4-dùng-chung>:<cổng-đầu-tiên>` với VPS NAT.
3. Đăng nhập bằng tài khoản và mật khẩu trong email bàn giao.

Bản Windows chưa kèm bản quyền, bạn cần tự nhập key hợp lệ.

## Việc nên làm ngay sau khi vào máy

- Đổi mật khẩu root bằng lệnh `passwd`, hoặc tốt hơn là dùng SSH key.
- Cập nhật hệ thống: `apt update && apt upgrade -y` (Debian/Ubuntu).
- Bật tường lửa và chỉ mở những cổng bạn cần.
- Tự sao lưu dữ liệu quan trọng. Bạn chịu trách nhiệm dữ liệu trên VPS của mình.

Vẫn không vào được? Nhắn CloudCode trên Discord hoặc Fanpage kèm lệnh bạn đã gõ và thông báo lỗi.
