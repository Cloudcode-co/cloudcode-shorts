---
title: "Bot, VPS hay game server: nên thuê gói nào ở CloudCode?"
slug: chon-goi-bot-vps-hay-game-server
description: "So sánh host bot, game server và VPS ở CloudCode để chọn đúng gói ngay lần đầu, kèm giá khởi điểm và khi nào nên dùng Windows."
date: 2026-12-14
lang: vi
tags: [huong-dan, nguoi-moi, chon-goi]
---

Nhiều bạn mới thấy gói rẻ là mua ngay, rồi mới biết đó không phải thứ mình cần. Bài này giúp bạn chọn đúng trong 1 phút.

## Trả lời nhanh

| Bạn muốn làm gì | Nên thuê | Giá từ |
|---|---|---|
| Chạy bot Discord hoặc Telegram 24/7 | Host bot (App) | Miễn phí, rồi 4.000₫/tháng |
| Chạy API nhỏ, cron, Uptime Kuma, PocketBase | Host bot (App) | 4.000₫/tháng |
| Mở server Minecraft, FiveM, Terraria, DST cho bạn bè | Game server | 20.000₫/tháng |
| Một máy riêng có quyền root, cài gì cũng được | VPS | 8.000₫/tháng |
| Một máy Windows điều khiển từ xa như PC | VPS chạy Windows | Hỏi CloudCode gói phù hợp |

Nếu chỉ cần treo bot thì đừng mua VPS. Host bot rẻ hơn, không phải tự cài hệ điều hành, và có gói miễn phí để thử.

## Host bot (App) là gì

Đây là chỗ chạy code có sẵn bảng điều khiển trên web (App Panel). Bạn tải code lên, bấm Start là bot chạy, bot lỗi thì xem log ngay trên đó. Panel có console, trình quản lý file, lịch chạy tự động, database và cổng mạng.

Host bot **không phải một máy tính riêng**. Bạn không có hệ điều hành riêng, không SSH vào quyền root được và không cài Windows được. Bù lại bạn không phải lo cập nhật hay bảo mật hệ điều hành.

- **App.Free:** miễn phí, mỗi tài khoản một server, 512 MB RAM, 1 GB ổ đĩa. Đủ cho một bot Discord nhỏ hoặc một API để thử.
- **App.Micro:** 4.000₫/tháng, 512 MB RAM, 2 GB ổ đĩa, 1 database. Hợp với bot nhẹ chạy cả ngày.
- **App.Tiny:** 7.000₫/tháng, 1 GB RAM, 5 GB ổ đĩa. Hợp với bot ở nhiều server Discord.

## Game server là gì

Game server cũng chạy trên App Panel, nhưng cấu hình mạnh hơn và có sẵn mẫu cho từng game. Bạn chọn game, chọn bản (Paper, Fabric, Forge…) rồi mời bạn bè vào.

- **Game.Standard:** 35.000₫/tháng, 3 vCPU, 4 GB RAM, 20 GB ổ đĩa, 2 bản sao lưu. Chơi được Minecraft có mod cho khoảng 5 đến 15 người, FiveM RP, Garry's Mod, Don't Starve Together.

## VPS là gì

VPS là một máy ảo có hệ điều hành riêng và quyền root. Bạn cài gì, chạy gì cũng được, Linux hoặc Windows. Đổi lại bạn phải tự quản lý máy: cập nhật, tường lửa, sao lưu.

Khi thuê VPS, bạn chọn một trong hai kiểu mạng:

- **NAT:** nhiều máy dùng chung một IPv4 công khai, máy của bạn được cấp vài cổng riêng trên địa chỉ đó. Kiểu này rẻ và ai cũng vào được.
- **IPv6:** máy có một địa chỉ IPv6 công khai của riêng nó, còn IPv4 chỉ dùng để đi ra ngoài. Mạng nhà hoặc 4G chưa có IPv6 thì không vào thẳng được, phải đi qua Cloudflare Tunnel.

Cách vào máy ở cả hai kiểu có trong bài [SSH vào VPS NAT và IPv6](/blog/ssh-vao-vps-nat-va-ipv6).

## Tôi muốn dùng Windows

VPS ở CloudCode chạy được Windows. Bạn điều khiển máy từ xa bằng Remote Desktop, dùng gần giống một PC nhưng không có màn hình gắn vào.

Bản Windows trên VPS chưa kèm bản quyền, bạn cần tự có key hợp lệ.

## Mua nhầm gói thì sao

Bạn có thể yêu cầu hoàn tiền trong vòng 24 giờ kể từ lúc thanh toán. Tiền được trả về số dư tài khoản CloudCode để mua gói đúng, không trả về ngân hàng hay thẻ. Sau 24 giờ thì không hoàn được, nên chọn kỹ trước khi bấm mua. Chi tiết ở mục hoàn tiền trong [Điều khoản dịch vụ](/tos).

## Vẫn chưa chắc nên chọn gì

Nhắn cho CloudCode trên Discord hoặc Fanpage, kể bạn định chạy cái gì, bên mình sẽ chỉ gói vừa đủ.
