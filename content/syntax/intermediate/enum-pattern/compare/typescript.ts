type Level = "low" | "high"; // 문자열 유니언

type Shape =
  | { kind: "circle"; r: number }
  | { kind: "rect"; w: number; h: number };

function area(s: Shape): number {
  switch (s.kind) { // kind를 보면 나머지 속성을 안다
    case "circle":
      return 3 * s.r * s.r;
    case "rect":
      return s.w * s.h;
    default: {
      const missing: never = s; // 새 종류를 추가하고 잊으면 여기서 컴파일 에러
      throw new Error(`모르는 도형: ${missing}`);
    }
  }
}

const score: Record<Level, number> = { low: 1, high: 10 }; // 빠뜨리면 컴파일 에러
console.log(score.high, area({ kind: "circle", r: 2 }), area({ kind: "rect", w: 3, h: 4 }));

const LEVELS = ["low", "high"] as const; // 값 목록에서 타입 만들기
type FromList = (typeof LEVELS)[number];
const picked: FromList = "low";
console.log(LEVELS, picked);
