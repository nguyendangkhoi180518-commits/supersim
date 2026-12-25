// HÌNH THẬT CỦA LINH THÚ (do bạn thiết kế). Game dùng hình ở đây thay cho hình vẽ tạm bằng canvas.
// Cách thêm: bỏ tệp PNG nền trong suốt vào assets/pets/ với tên  <id>-<bậc>.png  (bậc 1..5), ví dụ assets/pets/rong-4.png
// rồi thêm tên vào danh sách bên dưới. Không có trong danh sách thì game vẫn vẽ hình tạm, không bị lỗi.
// Quy cách hình: vuông 512x512 (hoặc 1024x1024), nền trong suốt, thú đứng giữa, chân chạm sát đáy ảnh (chừa ~4%), quay mặt nhìn thẳng.
// id các loài: soi gau rua meo chuot ga tho cao sua rong soc chim ma cu ngua | mới: cauvong longngoc baoho hoalan loc cachep
const ART_PETS=[
 // "rong-1","rong-2","rong-3","rong-4","rong-5",
];
const _artImg={};
function petArt(id,stage){const k=id+"-"+stage;if(!ART_PETS.includes(k))return null;let e=_artImg[k];
 if(!e){e=_artImg[k]={img:new Image(),ok:false};e.img.onload=()=>{e.ok=true};e.img.onerror=()=>{e.bad=true};e.img.src="assets/pets/"+k+".png"}
 return e.ok?e.img:null}
