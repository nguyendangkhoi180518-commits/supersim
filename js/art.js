// HÌNH THẬT CỦA LINH THÚ (do bạn thiết kế). Game dùng hình ở đây thay cho hình vẽ tạm bằng canvas.
// Cách thêm: bỏ tệp ảnh nền trong suốt (WebP 384x384 đang dùng; PNG cũng được nếu đổi đuôi ở petArt) vào assets/pets/ với tên  <id>-<bậc>.png  (bậc 1..5), ví dụ assets/pets/rong-4.png
// rồi thêm tên vào danh sách bên dưới. Không có trong danh sách thì game vẫn vẽ hình tạm, không bị lỗi.
// Quy cách hình: vuông 512x512 (hoặc 1024x1024), nền trong suốt, thú đứng giữa, chân chạm sát đáy ảnh (chừa ~4%), quay mặt nhìn thẳng.
// id các loài: soi gau rua meo chuot ga tho cao sua rong soc chim ma cu ngua | mới: cauvong longngoc baoho hoalan loc cachep
// Đã có đủ hình thật cho 21 loài x 5 bậc. Muốn quay lại hình vẽ tạm cho loài nào thì bỏ id đó khỏi ART_IDS.
const ART_IDS=["soi","gau","rua","meo","chuot","ga","tho","cao","sua","rong","soc","chim","ma","cu","ngua","cauvong","longngoc","baoho","hoalan","loc","cachep"];
const ART_PETS=ART_IDS.flatMap(id=>[1,2,3,4,5].map(k=>id+"-"+k));
const _artImg={};
function petArt(id,stage){const k=id+"-"+stage;if(!ART_PETS.includes(k))return null;let e=_artImg[k];
 if(!e){e=_artImg[k]={img:new Image(),ok:false};e.img.onload=()=>{e.ok=true};e.img.onerror=()=>{e.bad=true};e.img.src="assets/pets/"+k+".webp"}
 return e.ok?e.img:null}
