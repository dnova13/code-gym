function Animal(name) { // class가 없던 때의 방법
  this.name = name;
}
Animal.prototype.speak = function () {
  return `${this.name} 소리`;
};

class Dog extends Animal { // 같은 연결을 만든다
  speak() {
    return super.speak() + ": 멍멍";
  }
}

const dog = new Dog("바둑이");
console.log(dog.speak());
console.log(Object.getPrototypeOf(dog) === Dog.prototype, Object.getPrototypeOf(Dog.prototype) === Animal.prototype);
console.log(Object.hasOwn(dog, "name"), Object.hasOwn(dog, "speak"), "speak" in dog);

const base = { greet() { return `나는 ${this.name}`; } };
const user = Object.create(base); // base를 물려받는 객체
user.name = "kim";
console.log(user.greet(), Object.keys(user));

base.bye = () => "잘 가"; // 나중에 더해도 보인다
console.log(user.bye());

const dict = Object.create(null); // 아무것도 물려받지 않는다
console.log("toString" in dict, "toString" in {});
