**JavaScript의 객체는 다른 객체를 물려받습니다.** 속성을 못 찾으면 프로토타입이라는 연결을 따라 올라가며 찾습니다. `class`도 안에서는 이 방식으로 동작합니다.

## 속성을 찾는 순서

```steps
- { cells: ["dog", "Dog.prototype", "Animal.prototype", "Object.prototype", "null"], active: [0], text: "dog.eat()을 부릅니다. dog 자신에게는 eat이 없습니다." }
- { cells: ["dog", "Dog.prototype", "Animal.prototype", "Object.prototype", "null"], active: [1], done: [0], text: "Dog.prototype에도 없습니다. 한 칸 더 올라갑니다." }
- { cells: ["dog", "Dog.prototype", "Animal.prototype", "Object.prototype", "null"], active: [2], done: [0, 1], text: "Animal.prototype에서 찾았습니다. 끝(null)까지 없으면 undefined가 됩니다." }
```

**쓸 때는 올라가지 않습니다.** `dog.name = "x"`는 언제나 `dog` 자신에게 만들어집니다.

## 헷갈리는 두 이름

| 이름 | 무엇 |
|---|---|
| `Dog.prototype` | `new Dog()`로 만든 객체들이 물려받을 객체 |
| `Object.getPrototypeOf(dog)` | `dog`가 실제로 물려받은 객체 (`Dog.prototype`과 같다) |

`dog.__proto__`는 두 번째의 옛날 표기입니다. 새 코드에서는 쓰지 않습니다.

## new가 하는 일

1. 빈 객체를 만든다
2. 그 객체의 프로토타입을 `Dog.prototype`으로 연결한다
3. `this`를 그 객체로 두고 생성자를 실행한다
4. 생성자가 다른 객체를 돌려주지 않았으면 그 객체를 돌려준다

## 자주 쓰는 것

| 하고 싶은 일 | 방법 |
|---|---|
| 자기 속성인지 확인 | `Object.hasOwn(obj, "name")` |
| 물려받은 것까지 확인 | `"name" in obj` |
| 프로토타입을 정해 만들기 | `Object.create(proto)` |
| 아무것도 물려받지 않는 객체 | `Object.create(null)` |

## 자주 하는 실수

- **배열이나 객체를 프로토타입에 두면 모두가 함께 씁니다.** 객체마다 다른 값은 생성자에서 만듭니다.
- **`for...in`은 물려받은 속성까지 돕니다.** `Object.keys`를 씁니다.
- **`{}`를 사전으로 쓰면 `toString` 같은 키가 이미 있는 것처럼 보입니다.** `Map`을 씁니다.
- **화살표 함수에는 `prototype`이 없어서 `new`를 붙일 수 없습니다.**
