# Ếch trú ẩn bể thủy sinh – in 3D một màu, chia hai nửa

Kích thước khi ghép: ~198 (dài) × 158 (rộng) × 131 (cao) mm. Miệng ~112 × 84 mm. Khoang trong ~0,9 lít.

## File
| File | In bao nhiêu | Ghi chú |
|---|---|---|
| `ech_nua_phai_x+.stl` | 1 | Nửa phải, mặt cắt phẳng nằm ở x = 0 |
| `ech_nua_trai_x-.stl` | 1 | Nửa trái (bản đối xứng của nửa phải) |
| `chot_dinh_vi_x4.stl` | 4 | Chốt tròn Ø6 × 14 mm, in nằm ngang |
| `generate_frog.py` | – | Mã tạo mô hình; sửa tham số `P` rồi chạy lại để đổi kích thước |

## Cách đặt khi in
- Úp **mặt cắt phẳng xuống bàn in** (mô hình đã nằm đúng hướng, không cần xoay).
- Bật support kiểu tree/organic, chỉ cho phần **trần khoang miệng**. Support nằm trong miệng nên gỡ được.
- Lớp 0,2 mm, 4 vách, infill 20–30% (gyroid). Vật liệu: **PETG hoặc ASA** (PLA ngâm nước lâu sẽ mềm và giòn).
- Thể tích mỗi nửa ~877 cm³: infill 100% tốn khoảng 1,1 kg PETG, infill 20% + 4 vách khoảng 0,4–0,5 kg. Mỗi nửa in rất lâu (vài chục giờ), ước tính chưa kiểm bằng phần mềm slicer.

## Ghép
1. Cắm 4 chốt vào ổ chốt của nửa này, bôi keo epoxy hoặc keo AB an toàn cho bể cá, rồi úp nửa kia.
2. Chờ keo khô hoàn toàn và rửa sạch trước khi cho vào bể.

## Lưu ý quan trọng
- **Nổi trên nước:** thân là khối đặc, nhưng infill thưa tạo khoảng kín chứa không khí nên ếch có thể nổi. Bỏ đá nham thạch hoặc đá nặng vào khoang miệng để giữ ếch chìm.
- **Lỗ thoát nước** ở sàn khoang miệng có Ø4,4 mm, nên giữ khẩu độ này để không bị bít khi in.
- Màu xanh đốm, má hồng, mắt đen: mô hình chỉ có đốm nổi 0,9 mm, nên bạn tự sơn hoặc đổi màu filament giữa chừng.
