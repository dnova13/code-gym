const score = 85;
let grade;
if (score >= 90) {
  grade = "A";
} else if (score >= 80) {
  grade = "B";
} else {
  grade = "C";
}
console.log(grade);

const day = "토";
switch (day) {
  case "토":
  case "일":
    console.log("주말");
    break; // 없으면 아래까지 실행된다
  default:
    console.log("평일");
}

const items = [];
console.log(items ? "빈 배열도 참" : "거짓");
