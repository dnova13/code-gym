class Shape {
  area() { // 인터페이스가 없어서 이렇게 알리기도 한다
    throw new Error("area를 구현하세요");
  }
  show() {
    return `${this.constructor.name} ${this.area()}`;
  }
}

class Rect extends Shape {
  constructor(w, h) {
    super(); // this를 쓰기 전에 부른다
    this.w = w;
    this.h = h;
  }
  area() {
    return this.w * this.h;
  }
}

class Square extends Rect {
  constructor(side) {
    super(side, side);
  }
  show() {
    return "정사각형 = " + super.show();
  }
}

for (const s of [new Rect(2, 3), new Square(2)]) console.log(s.show());
console.log(new Square(1) instanceof Rect);
