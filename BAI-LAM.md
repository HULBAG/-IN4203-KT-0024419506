# IN4203 - Kiểm tra thực hành - Đề số 01

- Họ và tên: Ngô Hữu Bằng
- MSSV: 0024419506
- Lớp: DHCNTT24E-IT

## Phần 1. Chức năng đã làm

Ghi "xong", "một phần" hoặc "chưa làm".

| TT | Chức năng | Kết quả |
|---|---|---|
| 1 | Mở ứng dụng | | Xong
| 2 | Thẻ homestay | | Xong
| 3 | Danh sách | | Xong
| 4 | Tìm kiếm | | Xong
| 5 | Chi tiết | | Xong
| 6 | Đặt phòng | | Xong
| 7 | Xác nhận | | Xong
| 8 | Cử chỉ | | Xong

## Phần 2. Ý tưởng của em

- Tên chức năng: Tính chi phí chuyến đi và chia tiền nhóm khi đặt homestay.
- Giúp ai, trong việc gì: Giúp sinh viên hoặc nhóm bạn dự tính tiền phòng theo số đêm lưu trú, biết tổng tiền và số tiền ước tính mỗi người cần góp.
- Cách hoạt động: Ở màn hình đặt phòng, chọn số đêm và số người. Ứng dụng tính tổng tiền phòng bằng giá mỗi đêm nhân số đêm, sau đó chia đều tổng tiền cho số người. Đây là mức ước tính; phụ thu ăn sáng và các chi phí phát sinh chưa được tính.
- Dùng kiến thức của bài nào: Xử lý trạng thái và sự kiện nút bấm, tính toán dữ liệu, hiển thị giao diện bằng component, điều hướng giữa các màn hình, kiểm tra form và trình bày thông tin trong modal xác nhận (Bài 5–7).
- Cách dùng thử (mở màn hình nào, chạm vào đâu): Từ `Home`, chọn một homestay rồi vào `Detail` và bấm `Đặt phòng`. Dùng nút `+`/`-` để chọn số đêm và số người; kiểm tra tổng tiền và tiền chia đều tự cập nhật. Nhập họ tên cùng số điện thoại hợp lệ, bấm `Xác nhận đặt phòng` để xem lại chi phí trong hộp thoại xác nhận.

- Tên chức năng: Radar "Giờ học êm" & Lắc đổi gu Homestay
- Giúp ai, trong việc gì: Giúp sinh viên sắp thi/làm đồ án tìm homestay yên tĩnh quanh trường theo khung giờ, hoặc hết bí lựa chọn thì lắc nhẹ để app gợi ý ngẫu nhiên một chỗ ở hợp túi tiền.
- Dùng kiến thức của bài nào: Kết hợp layout thẻ & danh sách (Bài 2), điều hướng truyền tham số màn hình chi tiết/đặt phòng (Bài 5–6), xử lý form/trạng thái & modal/dialog (Bài 6–7), cử chỉ chạm/nhấn giữ (Bài 8), cùng bộ lọc khoảng cách/giá theo tọa độ trường (utils/distance.ts & các bài nền tảng).
- Cách dùng thử (mở màn hình nào, chạm vào đâu): Mở màn hình `Home` (danh sách homestay), bấm nút/chip "Yên tĩnh" hoặc lắc thiết bị (hoặc chạm nút "Gợi ý ngẫu nhiên" trên thanh công cụ nếu test trên giả lập/web) để nhảy thẳng sang `Detail` của homestay được chọn, sau đó nhấn giữ thẻ để ghim `♥` hoặc bấm "Đặt phòng".