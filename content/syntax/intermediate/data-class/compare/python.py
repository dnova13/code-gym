from dataclasses import dataclass, field, replace, astuple

@dataclass(frozen=True)  # frozen: 바꿀 수 없고, 딕셔너리의 키로 쓸 수 있다
class User:
    name: str
    age: int

@dataclass(order=True)   # order: 크기 비교까지
class Task:
    priority: int
    title: str = field(compare=False)
    tags: list[str] = field(default_factory=list, compare=False)

a = User("kim", 20)
print(a)
print(a == User("kim", 20), len({a, User("kim", 20)}))
print(replace(a, age=21))
name, age = astuple(a)
print(name, age)
print(min(Task(2, "청소"), Task(1, "공부")).title)
