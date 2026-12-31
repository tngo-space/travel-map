# Đi đâu · Nhật ký hành trình

Tạo video bản đồ dọc 9:16 từ các chặng đi. Ứng dụng chạy trong trình duyệt, không cần tài khoản hoặc khóa API.

## Chạy trên máy

Dùng Node.js 22.12 trở lên, npm và Bash trên macOS hoặc Linux. Chạy lần lượt trong thư mục dự án.

```sh
npm install
npm run map:fetch
npm run dev
```

Lần đầu cần Internet để tải bản đồ, phông chữ và công cụ PMTiles. Chờ tải xong rồi mở địa chỉ localhost mà Vite in ra. Bản đồ và phông chữ nằm trong `public/map/`. Khi triển khai, chạy `npm run build`, phục vụ `dist/` qua HTTPS và bật HTTP Range cho tệp PMTiles. Chạy `npm test` để kiểm tra hoặc `npm run typecheck` để kiểm tra kiểu.

## Tạo video

1. Chọn **Dùng dữ liệu mẫu** để thử hành trình từ Hà Nội đến Bangkok hoặc nhập điểm đi và điểm đến. Có thể gõ không dấu như `da lat`. Chọn một kết quả bằng chuột hoặc dùng ↑, ↓ và Enter. Nhấn Esc để đóng danh sách.
2. Chọn ngày và phương tiện rồi nhấn **Thêm chặng**. Chặng tiếp theo lấy điểm đến và ngày kết thúc của chặng trước làm mặc định. Dùng các nút cạnh từng chặng để đổi thứ tự, sửa hoặc xóa. Video theo thứ tự trong danh sách.
3. Mở **Tùy chỉnh video** để sửa tiêu đề, phụ đề, nền bản đồ, màu đường đi, ngày, số km và thời lượng 15, 30 hoặc 60 giây.
4. Nhấn phát hoặc kéo thanh thời gian. Trên điện thoại, nhấn **Xem trước** ở cuối màn hình. Chọn **Tạo video** và giữ trang mở. Có thể hủy trong lúc tạo. Khi hoàn tất, chọn **Lưu video** hoặc **Chia sẻ** nếu thiết bị hỗ trợ chia sẻ tệp.

### Dán nhiều chặng

Mỗi dòng gồm hai địa điểm, khoảng ngày theo thứ tự ngày/tháng/năm và phương tiện.

```text
Hà Nội > Đà Nẵng | 01/03/2026 - 05/03/2026 | máy bay
Đà Nẵng > Hội An | 05/03/2026 - 06/03/2026 | xe máy
```

Các phương tiện gồm máy bay, ô tô, xe máy, tàu hỏa và tàu thủy. Kiểm tra từng dòng trước khi thêm. Chức năng dán chỉ nhận tên khớp duy nhất trong danh sách có sẵn. Với địa điểm khác, thêm riêng bằng ô tìm kiếm.

## Trình duyệt và giới hạn

Dùng Chrome hoặc Edge mới trên localhost hoặc HTTPS, bật tăng tốc đồ họa và WebGL 2. Xuất video cần WebCodecs với bộ mã hóa H.264 (MP4) hoặc VP9 (WebM) ở 1080 × 1920, 30 khung hình/giây. Khả năng xuất phụ thuộc thiết bị. Trình duyệt cần đủ bộ nhớ để giữ video đến khi tải xuống. Đường ô tô và xe máy dùng chung dữ liệu định tuyến ô tô. Khi không lấy được đường đi, ứng dụng vẽ đường ước tính. Các tuyến và số km chỉ để minh họa.

## Dữ liệu và quyền riêng tư

- Trình duyệt lưu các chặng đã thêm, tùy chỉnh và bộ nhớ đệm đường đi trong localStorage của địa chỉ đang mở. Dùng **Sao lưu** để tải tệp JSON trước khi xóa dữ liệu trình duyệt hoặc chuyển máy. **Nhập JSON** kiểm tra tệp và thay thế hành trình. Tệp chứa cả ngày và tọa độ.
- Khi gõ từ hai ký tự và dừng khoảng 300 mili giây, ô tìm kiếm gửi nội dung truy vấn tới Photon tại `photon.komoot.io` để bổ sung kết quả. Danh sách có sẵn vẫn dùng được nếu dịch vụ mất kết nối. Dán nhiều chặng được phân tích tại máy.
- Khi xem trước chặng ô tô hoặc xe máy chưa có trong bộ nhớ đệm, ứng dụng có thể gửi tọa độ hai đầu tới OSRM tại `router.project-osrm.org`. Các dịch vụ này cũng nhận địa chỉ IP theo kết nối mạng.
- Tiêu đề, ngày đi, tệp sao lưu và video được xử lý tại máy. Chỉ khi bạn chọn chia sẻ, hệ điều hành mới chuyển video cho ứng dụng bạn chọn.

## Hình khi đến nơi

Hơn 200 hình tự vẽ bật lên khi đến các địa điểm phổ biến: theo thành phố trước, theo quốc gia nếu nơi đó chưa có hình riêng. Mỗi hình bật một lần và không bật ở nơi xuất phát. Ở từng chặng, mục **Hình khi đến nơi** cho phép chọn hình khác hoặc tắt.

Thêm hình mới trong `src/stickers/packs/`, theo mẫu ở `src/stickers/types.ts`.

## Bản public

Web được deploy tự động lên https://tngo-space.github.io/travel-map/ mỗi khi push lên `main`. Bản này chỉ có bản đồ chi tiết cho các vùng trong `src/engine/regions.json`; nơi khác dùng bản đồ thế giới ít chi tiết hơn.

## Giấy phép

Mã nguồn dùng giấy phép [MIT](LICENSE). Các phần sau giữ giấy phép riêng:

- Font Be Vietnam Pro: SIL Open Font License, xem `public/map/BeVietnamPro-OFL.txt`.
- Dữ liệu bản đồ: © OpenStreetMap contributors (ODbL), đóng gói bởi Protomaps. Giữ dòng ghi nguồn trong video khi chia sẻ.
