const score: number = 85;
let grade: string;
if (score >= 90) {
  grade = "A";
} else if (score >= 80) {
  grade = "B";
} else {
  grade = "C";
}
console.log(grade);

function kind(day: "월" | "토" | "일"): string {
  switch (day) {
    case "토":
    case "일":
      return "주말";
    default:
      return "평일";
  }
}
console.log(kind("토"));

const items: string[] = [];
console.log(items ? "빈 배열도 참" : "거짓");
