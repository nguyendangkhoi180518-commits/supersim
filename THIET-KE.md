# Linh Thú Mỏ Báu – tài liệu thiết kế (bản nháp 1)

Nền tảng: game mine-simulator hiện có (đào quặng, thú cưng, bản đồ, thám hiểm, câu đố lớp 1–3).
Mục tiêu: biến thành game nuôi linh thú hoàn chỉnh, đẹp, sinh động, trẻ lớp 1–3 chơi vừa vui vừa học.
Trạng thái: CHƯA code. Chờ chốt các câu hỏi ở mục 10.

## 1. Rút ra từ tham khảo

| Nguồn | Bài học áp dụng |
|---|---|
| Prodigy Math (game toán + thú, hàng chục triệu người chơi) | Thú bắt được và tiến hóa là động lực mạnh nhất. Nhưng Common Sense Media chê: nhiều lúc toán chỉ là phần phụ, giữa các câu hỏi cách nhau rất lâu, và mô hình trả phí gây khó chịu. => Câu hỏi phải nằm TRONG hành động chính, không bán hàng ép trẻ. |
| Nghiên cứu Habgood & Ainsworth (Zombie Division, trẻ 7–11 tuổi) | "Tích hợp nội tại": nội dung học là chính cơ chế chơi, không phải lớp đường bọc ngoài. Trẻ học nhiều hơn và tự chơi lâu hơn gấp 7 lần. => Cho ăn, ấp trứng, tiến hóa, chiến đấu đều BẰNG việc giải bài. |
| Game idle (GameAnalytics, Adjust) | Idle giữ chân tốt (stickiness 18% so với 10,5%). Nhưng chỉ bấm thì nông, cần kết hợp cơ chế khác. Trải nghiệm đầu tiên phải tốt, đừng nhồi quá nhiều nội dung ngay. Thu nhập khi vắng mặt là đòn bẩy giữ chân. |
| Game ấp trứng (Pets Roll, Mystic Hatch, Tiny Egg Clicker) | Trứng nhiều bậc, nhiều ô ấp, thú trùng thì dồn sao để mạnh hơn, hiếm có biến thể "lấp lánh". |
| Tài liệu "game feel / juice" | Hiệu ứng mạnh = rung màn hình (bình phương cường độ để đòn nhẹ chỉ khẽ rung) + khựng hình ngắn + chớp trắng + số bay + hạt nổ. Cảnh báo: lạm dụng làm choáng. |

Hạn chế của tham khảo: chưa có nguồn nào đánh giá thiết kế "không phạt" cho trẻ 6–8 tuổi. Phần "không phạt" dưới đây là quyết định thiết kế của tôi, cần thử với trẻ thật.

## 2. Vấn đề của bản hiện tại

1. Câu đố bật ra như hộp thoại ngắt mạch chơi (đây là "lớp đường bọc").
2. Có phạt: dơi cướp xu, bom nổ mất xu, sai thì "quặng phản công". Trẻ 6–8 tuổi dễ nản.
3. Thú cưng chỉ là hệ số nhân xu, vẽ bằng emoji nên không có cá tính, không có tiến hóa.
4. Chỉ một vòng chơi: bấm, mua, mở khu. Thiếu mục tiêu ngắn hạn và mục tiêu dài hạn.

## 3. Ba vòng lặp chơi

| Vòng | Thời lượng | Nội dung | Cảm giác muốn tạo |
|---|---|---|---|
| Vi mô | 0–10 giây | Chạm quặng, đá vỡ, xu bay vào ví, thú hỗ trợ | Sướng tay, đã |
| Trung | 1–5 phút | Trứng rơi, chăm thú (giải bài), chướng ngại vật, mở trứng | "Thêm một chút nữa" |
| Dài | nhiều ngày | Tiến hóa, mở khu mỏ, sưu tập đủ thú, thử thách ngày | Muốn quay lại |

## 4. Hệ thống linh thú

**5 hệ gắn với 5 vùng mỏ đầu:** Đá, Kim (vàng), Pha lê (kim cương), Lửa (ruby), Hư không. Các khu mỏ sau (lục bảo, băng, dung nham, thiên hà) ra thú hệ pha trộn.

**Quy mô:** 15 loài (3 loài mỗi hệ), mỗi loài 3 bậc (Con, Trưởng thành, Thần thú) = 45 hình dạng.

**Trứng:**
- 4 bậc: Thường, Bạc, Vàng, Cầu vồng. Trứng cao ra thú hiếm hơn.
- Độ hiếm: Thường, Hiếm, Sử thi, Thần thoại. Có "bảo hiểm": sau 10 trứng không ra Hiếm thì quả tiếp theo chắc chắn Hiếm.
- Ô ấp: bắt đầu 1, mở rộng đến 4.
- Cách ấp: chạm ấm trứng + giải bài đếm/ghép. Có thể ấp nhanh bằng thêm bài đúng, không cần chờ thật nhiều giờ.
- Nguồn trứng: đập đá đặc biệt, thắng quái, rương, nhiệm vụ ngày.

**Chăm sóc (không có thú chết, không bệnh):**
- Thanh Vui và Thân thiết. Không chăm thì thú chỉ buồn ngủ (giảm bonus còn 50%), chăm là tỉnh lại. Không bao giờ mất thú.
- Cho ăn = giải bài (xem mục 5).
- Vuốt ve, chơi mini-game ngắn để tăng Thân thiết.

**Tiến hóa:**
- Điều kiện: đủ cấp, đủ Thân thiết, và qua "thử thách tiến hóa" (một chuỗi 3 bài).
- Thú trùng loài đổi thành sao, dồn sao để tăng sức mạnh (kiểu Mystic Hatch).

**Kỹ năng theo hệ (chạm để dùng, hồi chiêu vài chục giây):**
- Đá: đập vỡ mọi chướng ngại vật trên màn hình.
- Kim: xu x3 trong 10 giây.
- Pha lê: đóng băng chướng ngại vật 5 giây.
- Lửa: đòn chí mạng liên tiếp.
- Hư không: tự giải một câu đố (trẻ vẫn thấy lời giải).

**Đội hình:** 3 thú ra trận (đã có 3 làn trong game). Thêm ô thứ 4 và 5 bằng nâng cấp.

## 5. Học bằng chơi (tích hợp nội tại)

| Hành động trong game | Bài học | Lớp |
|---|---|---|
| Cho ăn: "thú muốn 7 quả, kéo đúng số quả vào bát" | Đếm, tạo số | 1 |
| Ấp trứng: "trứng nứt thành 3 + 4 vết, gõ đủ số lần" | Cộng trừ | 1–2 |
| Tiến hóa: lặp lại chuỗi màu, hoàn thành quy luật | Quy luật | 1–3 |
| Chiến đấu: chọn đáp án đúng là đòn đánh | Mọi dạng | 1–3 |
| Chuồng thú: xếp thú theo hàng "từ bé đến lớn" | So sánh, sắp xếp | 1–2 |
| Bán quặng ở chợ: tính tiền thối | Tiền Việt | 2–3 |
| Xem giờ cho thú ngủ, thức | Đồng hồ | 1–2 |
| Đặt tên thú, ghép chữ | Chính tả, từ vựng | 1–3 |
| Mở rộng chuồng: tính chu vi, diện tích | Hình học | 3 |

Nguyên tắc:
- Sai không bao giờ mất thú hay mất xu. Chỉ chưa có thưởng thêm, hiện gợi ý và cho thử lại.
- Câu hỏi ít nhất mỗi 1–2 phút chơi, không để giữa các bài quá xa.
- Bài tự điều chỉnh: đúng liên tiếp thì khó hơn, sai liên tiếp thì dễ hơn.
- Có "Góc phụ huynh": xem bé giỏi/yếu dạng nào, không cần tài khoản.

## 6. Bỏ hình phạt, giữ thử thách

- Dơi, ma, ốc sên: không còn cướp xu. Thay bằng: nếu để chúng bay qua thì nhỡ mất cơ hội thưởng (không mất gì sẵn có).
- Bom: cháy xì xèo, bấm tháo ngòi thì có thưởng, để nổ thì chỉ rung nhẹ + mất combo.
- Quặng hồi máu: giữ nguyên (không mất tài sản).
- Thử thách ngày/tuần: nhiệm vụ nhỏ có thưởng, nghỉ ngày nào cũng không bị mất chuỗi (có "ngày nghỉ miễn phí").

## 7. Hiệu ứng và hình ảnh

**Hình thú: vẽ bằng canvas theo tham số** (không cần bộ ảnh):
- Thân tròn mềm, mắt to có chớp, má hồng, đuôi/sừng/cánh theo loài.
- Mỗi bậc tiến hóa thêm chi tiết: Con (tròn bé) → Trưởng thành (thêm sừng, đuôi) → Thần thú (cánh, hào quang, hạt bay quanh người).
- Hoạt ảnh: nhún dẻo (squash & stretch), thở, chớp mắt, nhảy mừng khi được cho ăn, ngủ có "Zzz", đi theo ngón tay.

**Danh sách hiệu ứng:**
1. Đập quặng: khựng hình 50–80 ms khi đòn mạnh, rung theo cường độ bình phương, mảnh đá văng theo vật lý, chớp trắng, số sát thương nảy.
2. Xu: bay cong vào ví, ví rung và "ting", âm cao dần theo combo.
3. Trứng: rung mạnh dần theo tiến độ, nứt từng bước có tia sáng, nổ hạt khi nở, thú nhảy ra với "tada".
4. Tiến hóa: thú phát sáng, quay, hình bóng biến dạng sang dạng mới, vòng hạt tỏa ra, chớp trắng, tiếng chuông.
5. Khu mỏ: mỗi khu có thời tiết riêng (tuyết rơi, đom đóm, tro lửa, sao băng), 3 lớp nền chuyển động chậm (parallax), ngày/đêm theo giờ thật.
6. Giao diện: nút nảy khi bấm, bảng trượt vào mượt, thông báo "toast", rung điện thoại (navigator.vibrate) khi nở trứng.
7. Âm thanh: nhạc nền nhẹ theo khu, âm hiệu ứng nhiều lớp, có nút tắt riêng nhạc/tiếng.

**Ngân sách hiệu năng:** tối đa khoảng 300 hạt cùng lúc, tái sử dụng đối tượng (không cấp phát liên tục), tự giảm hiệu ứng nếu khung hình xuống dưới 40 FPS. Có chế độ "Giảm chuyển động" (tắt rung, giảm chớp) cho bé nhạy cảm.

## 8. Kiến trúc kỹ thuật

- Thư mục mới `F:\APP\projects\linh-thu-mo`. Giữ nguyên mine-simulator.
- Một file index.html + vài file JS tách theo module: dữ liệu thú, bài học, hiệu ứng, lưu game.
- Lưu bằng localStorage có số phiên bản (để sau này sửa mà không mất tiến trình).
- Dữ liệu thú, trứng, bài học để dạng bảng JSON, dễ chỉnh cân bằng.
- Đóng gói APK sau (Capacitor) nếu muốn đưa lên Google Play.

## 9. Lộ trình, mỗi bước chơi được ngay

| Bước | Nội dung | Kiểm tra xong khi |
|---|---|---|
| 1 | Khung mới, hệ thống thú vẽ bằng canvas, trứng, ô ấp, chuồng thú | Ấp ra được ít nhất 5 loài, nhìn đã đẹp |
| 2 | Chăm sóc (cho ăn bằng bài học), thân thiết, tiến hóa | Một thú tiến hóa đủ 3 bậc với hiệu ứng |
| 3 | Gộp vòng đào, khu mỏ, chướng ngại vật, bỏ hình phạt | Chơi 10 phút liền không bị ngắt mạch |
| 4 | Kỹ năng theo hệ, đội hình, thám hiểm cùng thú | Mỗi hệ có kỹ năng riêng dùng được |
| 5 | Hiệu ứng đầy đủ, âm thanh, nhiệm vụ ngày, góc phụ huynh | Qua checklist mục 7 |
| 6 | Cân bằng, thử với trẻ thật, sửa | Trẻ chơi 15 phút không bỏ giữa chừng |

## 10. Cần bạn chốt

1. Phong cách hình: dễ thương tròn mềm (đề xuất), hay pixel, hay vẽ tay?
2. Số loài thú ban đầu: 15 loài (đề xuất) hay ít hơn cho nhanh?
3. Nền tảng: chỉ web trên máy tính/điện thoại, hay cần APK Google Play?
4. Có quảng cáo hay mua trong game không? (Đề xuất: không, vì đối tượng là trẻ nhỏ. Nếu đưa lên Google Play cần theo chương trình Families.)
5. Tên game và nhân vật chính (đề xuất tạm: "Linh Thú Mỏ Báu").

## 11. Đã chốt (24/12/2026)

- Phong cách: dễ thương tròn mềm. 15 loài. Chỉ web. Không quảng cáo. Tên: **Linh Thú Super Sim**.
- Bước 1 đã làm: đào quặng (hiệu ứng rung, khựng hình, vụn đá, xu bay), trứng 4 bậc, ô ấp (1 đến 4), nở trứng có cảnh quay, chuồng thú sống động, sách thú 15 loài × 3 bậc, đội đi đào (tối đa 3).
- Chưa làm: chăm sóc bằng bài học, tiến hóa thật, kỹ năng hệ, thám hiểm, câu đố lớp 1–3, chướng ngại vật, khu mỏ. Đó là bước 2 trở đi.
- `xem-thu.html` là trang xem nhanh hình thú (thêm `#s=1|2|3` để đổi bậc, `#m=eggs` để xem trứng).

## 12. Bước 2 đã làm (24/12/2026)

- **Bài học**: `js/lessons.js`, 47 dạng bài Toán + Tiếng Việt lớp 1–3 theo `NGAN-HANG-BAI-HOC.md`. Toán do máy tính đáp án; Tiếng Việt viết tay, cần thầy cô/phụ huynh duyệt. Độ khó tự tăng/giảm theo từng dạng bài (3 đúng ngay liền nhau thì lên, 2 sai liền nhau thì xuống). Sai không bị phạt: lần sai đầu có gợi ý, sai lần hai thì đáp án sáng lên. Có nút "🚩 Báo lỗi bài này".
- **Tab 📚 Lớp học**: chọn lớp 1/2/3, bài 5 câu (Toán, Tiếng Việt, Tổng hợp). Xu thưởng tính theo bài: một câu đúng ngay ≈ 10 lần chạm quặng (theo kịp cuốc, khu mỏ, đội thú), thêm thưởng hoàn thành theo số sao; 3 sao tặng trứng; bài đầu mỗi ngày tặng Trứng Bạc.
- **Nuôi bằng bài học + tiến hóa thật**: Chuồng thú → "Cho ăn (giải đố)" tăng tình bạn; đủ mốc (bậc 1→2: 5, bậc 2→3: 15, trừ đi số sao, tối thiểu 3 và 8) thì bấm "Tiến hóa" có cảnh quay (hào quang, bóng trắng, nổ pháo giấy).
- **Khu mỏ**: 5 khu (Hang Tinh Thể, Rừng Ngọc Lục Bảo, Núi Băng Giá, Hồ Dung Nham, Thiên Hà Hư Không), mở bằng xu, hệ số xu ×1/2.5/6/15/40, độ khó câu đố tối thiểu tăng dần.
- **Chướng ngại vật**: sau vài quặng sẽ có vật chắn (cổng đá, dây leo, tường băng, nham thạch, cổng hư không); giải đố để mở, hoặc "Đi đường vòng" (không thưởng, không phạt).
- **Kỹ năng theo hệ** (nút tròn bên phải, nạp bằng đào quặng và giải bài): Đá = Rung đất, Kim = Mưa xu, Pha lê = Soi sáng (làm mờ đáp án sai / 8 lần bạo kích), Lửa = Phun lửa (đốt chướng ngại / đánh quặng), Hư không = Dịch chuyển (đổi câu / vỡ quặng ngay).
- **Góc phụ huynh** trong ⚙️: đổi lớp, thống kê tỉ lệ đúng ngay, số báo lỗi.
- Tự kiểm tra: mở `index.html#selftest=1&give=all`, tiêu đề trang sẽ báo `TEST OK 33` nếu cả vòng chơi (bài học, cho ăn, tiến hóa, khu mỏ, chướng ngại, kỹ năng, lưu game) chạy đúng.
- **Chưa làm**: thám hiểm, nhiệm vụ hằng ngày, bài Tiếng Việt chưa có người duyệt, chưa thử trên điện thoại thật và chưa kiểm tra âm thanh.

## 13. Bước 3 (24/12/2026)

- **Thám hiểm** (nút 🧭 trên đầu màn hình): 5 tuyến theo khu mỏ đã mở, mỗi tuyến 7 điểm dừng (rương, ổ trứng, cổng đố, bạn mới, nghỉ chân, kho báu lớn). Hệ của đội cho lợi thế: Pha lê thấy trước điểm dừng, Kim +25% xu, Đá thêm tình bạn, Lửa đốt cổng đố, Hư không thêm cơ hội trứng. Lần đầu đi hết tuyến được 1 sao cho một linh thú.
- **Nhiệm vụ hằng ngày** (nút 📋): 3 nhiệm vụ mỗi ngày (cùng ngày thì ai cũng như nhau), nhận xu từng nhiệm vụ; đủ 3 tặng Trứng Bạc, đủ 7 ngày liền tặng Trứng Vàng.
- **Chơi trên điện thoại**: game là PWA (manifest, biểu tượng, service worker), mở bằng link, "Thêm vào màn hình chính" để cài, chơi được cả khi mất mạng. Đã commit trên máy (nhánh main), chưa đẩy lên GitHub vì repo chưa được tạo.

**Cập nhật 26/12/2026:** bỏ Lớp 2; game có ba lựa chọn học là Lớp 1, Lớp 3 và Tiếng Anh lớp 3 (js/tieng-anh.js). Các chỗ ghi “lớp 1–3” hoặc “lớp 1/2/3” ở trên là thiết kế cũ.
