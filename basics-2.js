
//ฝึกเขียนฟังก์ชันหาพื้นที่รูปสามเหลี่ยม
function triangleArea(base, height) {
  return 0.5 * base * height;
}

// รับค่าจากผู้ใช้
let base = parseFloat(prompt("กรุณาป้อนค่าฐานของสามเหลี่ยม: "));
let height = parseFloat(prompt("กรุณาป้อนค่าความสูงของสามเหลี่ยม: "));

// เรียกใช้ฟังก์ชัน
let area = triangleArea(base, height);

// แสดงผลลัพธ์
console.log("พื้นที่รูปสามเหลี่ยมคือ: " + area);