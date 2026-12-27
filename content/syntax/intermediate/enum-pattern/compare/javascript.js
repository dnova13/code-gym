const Level = Object.freeze({ LOW: "low", HIGH: "high" }); // enum이 없어서 이렇게 쓴다

function area(shape) {
  switch (shape.kind) {
    case "circle":
      return 3 * shape.r * shape.r;
    case "rect": {
      const { w, h } = shape; // case 안에서 const를 쓸 때는 중괄호로 감싼다
      return w * h;
    }
    default: // 빠뜨린 것을 알려주지 않으므로 직접 막는다
      throw new Error(`모르는 도형: ${shape.kind}`);
  }
}

console.log(Level.HIGH, Object.values(Level));
console.log(area({ kind: "circle", r: 2 }), area({ kind: "rect", w: 3, h: 4 }));

const message = { low: "낮음", high: "높음" }[Level.LOW] ?? "모름"; // 객체로 나누기
console.log(message);
