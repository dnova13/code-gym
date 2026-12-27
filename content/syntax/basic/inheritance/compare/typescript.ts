interface Shape { // 약속
  area(): number;
}

class Rect implements Shape {
  constructor(
    protected w: number,
    protected h: number,
  ) {}
  area(): number {
    return this.w * this.h;
  }
  show(): string {
    return `${this.constructor.name} ${this.area()}`;
  }
}

class Square extends Rect {
  constructor(side: number) {
    super(side, side); // 부모 생성자를 먼저 부른다
  }
  override show(): string {
    return "정사각형 = " + super.show();
  }
}

const circle: Shape = { area: () => 3.14 }; // implements 없이 모양만 맞아도 된다
console.log(new Rect(2, 3).show());
console.log(new Square(2).show());
console.log(circle.area(), new Square(1) instanceof Rect);
