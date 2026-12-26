# Linh Thú Super Sim

Game web cho bé tiểu học (Lớp 1, Lớp 3 và Tiếng Anh lớp 3): đào quặng, ấp trứng, nuôi và tiến hóa linh thú, vừa chơi vừa học Toán, Tiếng Việt và Tiếng Anh.
Không quảng cáo, không thu thập dữ liệu; tiến trình chỉ lưu trong trình duyệt của máy đang chơi.

- Chơi: mở trang web này trên điện thoại hoặc máy tính. Trên điện thoại có thể chọn "Thêm vào màn hình chính" để cài như ứng dụng và chơi cả khi mất mạng.
- Bài Tiếng Việt do người soạn, nếu thấy sai hãy bấm "🚩 Báo lỗi bài này" trong câu hỏi.
- Thiết kế: `THIET-KE.md`. Ngân hàng bài học: `NGAN-HANG-BAI-HOC.md`.
- Chạy trên máy: `START-GAME.bat` (cần Python). Tự kiểm tra: mở `index.html#selftest=1&give=all`, tiêu đề trang báo `TEST OK`.

## Cập nhật: 5 bậc tiến hóa, loài hiếm mới, nạp hình thật
- Mỗi linh thú có **5 bậc** (MAXST trong js/data.js). Bậc 4 và 5 cần nhiều "tình bạn" hơn, đào mạnh hơn (bậc 5 = ×3), có hào quang; bậc 5 có vương miện sao.
- Thêm độ hiếm **Huyền thoại** (màu hồng) và 6 loài mới: Điểu Cầu Vồng, Long Ngọc, Hổ Nguyệt, Hỏa Lân, Hươu Thần, Cá Chép Hóa Rồng. Hiện đang dùng hình tạm; thay bằng hình thật theo hướng dẫn trong js/art.js.
- Nạp hình thật: bỏ PNG nền trong suốt 512x512 vào assets/pets/ tên `<id>-<bậc>.png`, rồi thêm tên vào ART_PETS trong js/art.js. Xem trước tất cả: mở xem-thu.html#s=5 (s = bậc 1..5).

## Học lồng trong chơi (thêm)
- **Quặng đố** (~14% quặng, có dấu ? vàng): đào tới nửa chừng hiện câu hỏi; đúng ngay thưởng ×4, đúng sau gợi ý ×2, bấm "Đào tiếp" thì đào bình thường.
- **Ấp trứng thông minh**: trứng ấm tới 55% thì có câu đố; đúng thì trứng ấm nhanh hơn.
- **Thử thách tiến hóa** lên bậc 4 và 5: 3 câu Toán/Tiếng Việt (khó hơn ở bậc 5), sai 2 lần thì đáp án sáng lên nên bé nào cũng qua được.
- Giữ nguyên: cổng chắn đường, cho ăn, thám hiểm, nhiệm vụ ngày, tab Lớp học.

## Phong cảnh 10 khu (js/phong-canh.js)
Màn Đào vẽ cảnh bằng `PhongCanh.ve(...)`: mảng `KHU` theo đúng thứ tự `ZONES`, mỗi khu gồm các lớp từ xa tới gần (`s` hình tĩnh, `d` phần chuyển động).
Khu thêm sau mà chưa có trong `KHU` thì game tự dùng cảnh kiểu cũ ở `js/decor.js`.

## Thêm khu mỏ và đồ họa (js/decor.js)
- 10 khu mỏ (thêm 5): Rừng Nấm Phát Quang, Sa Mạc Vàng Kim, Đáy Biển San Hô, Thành Phố Mây Kẹo, Tinh Cầu Cầu Vồng. Hệ số xu ×100 đến ×4000, giá mở khóa 60M đến 3T xu.
- Mỗi khu có phong cảnh riêng chuyển động (nhũ đá, đom đóm, cực quang, núi lửa, tinh vân, nấm khổng lồ, mặt trời và kim tự tháp, cá bơi, mây và kẹo mút, cầu vồng), cảnh gần ở mặt đất, và chướng ngại có hình riêng.

## Cập nhật: câu hỏi chống trùng + câu tư duy, hình WebP
- Câu hỏi: nhớ 80 câu gần nhất (lưu cả khi tắt game), xoay vòng dạng bài, đổi vị trí đáp án đúng.
- Thêm dạng "Tư duy" cho Toán và Tiếng Việt lớp 1–3 (quy luật dãy hình/số, khác loại, xếp thứ tự, cân bằng, bắt tay, trồng cây, số lớn nhất/bé nhất, câu đố vui, sắp xếp câu, thành ngữ). Bài Tiếng Việt vẫn cần thầy cô/phụ huynh duyệt.
- Hình thú nén từ PNG 512 (19 MB) sang WebP 384 (2,9 MB). Bản gốc PNG vẫn ở linh-thu-moi/pets (không đưa lên git).

## Tiếng Anh lớp 3 thay cho Lớp 2 (js/tieng-anh.js)
- Bé chọn một trong ba: Lớp 1, Lớp 3 (Toán + Tiếng Việt) hoặc Tiếng Anh 3 (Từ vựng + Mẫu câu). Câu đố ở mọi chỗ trong game đi theo lựa chọn này. Danh sách lựa chọn: `GRADES` trong js/learn.js.
- Bài Tiếng Anh theo chủ đề 20 unit sách Tiếng Anh 3 Global Success: 137 từ, 10 dạng bài. Mức 1 chỉ dùng Unit 1–10, từ mức 2 dùng đủ 20 unit.
- Thêm từ: thêm một dòng vào `TU`. Thêm câu: thêm vào `HOI_DAP`, `DIEN` hoặc `XEP`.
- Bé đang lưu ở Lớp 2 cũ: giữ nguyên thú, xu và tiến trình, chỉ được hỏi lại muốn học gì.

## Hẹn giờ chơi + khóa mật khẩu (js/hengio.js)
- Lần đầu mở game, ba mẹ đặt mật khẩu số (4–6 chữ số) và giờ chơi tối đa mỗi ngày (hoặc không giới hạn) trước khi bé chơi.
- Hết giờ: màn hình khóa, chỉ nhập đúng mật khẩu mới chơi tiếp (chọn chơi thêm 10/15/20/30/60 phút hoặc tắt hẹn giờ). Tải lại trang (F5) vẫn khóa. Nhập sai 5 lần thì chờ 30 giây.
- Chỉ tính giờ khi trang đang mở và hiển thị. Chip ⏳ đếm ngược ở góc trên; báo còn 5 phút và 1 phút.
- Đổi giờ, đổi mật khẩu, khóa ngay: ⚙️ Cài đặt, nút "Hẹn giờ chơi (ba mẹ)". Nút "Chơi lại từ đầu" cũng cần mật khẩu.
- Giới hạn: khóa nằm trong trình duyệt. Xóa dữ liệu trình duyệt, dùng trình duyệt khác hoặc ẩn danh vẫn vượt được; nên dùng thêm khóa của hệ điều hành.
- Các liên kết thử nghiệm (#selftest=1, #give=all...) dùng kho lưu riêng, không đụng tiến trình thật.
