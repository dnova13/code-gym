import json
from dataclasses import asdict, dataclass


@dataclass
class User:
    name: str
    age: int


text = json.dumps({"name": "김", "age": 20, "memo": None}, ensure_ascii=False)
print(text)

data = json.loads('{"name": "lee", "age": 31, "tags": ["a", "b"]}')
print(data["tags"][0], data.get("memo", "없음"))  # 없을 수도 있으면 get

print(json.dumps(asdict(User("park", 7)), indent=2))  # 보기 좋게
try:
    json.loads("{'name': 1}")  # 작은따옴표는 안 된다
except json.JSONDecodeError as e:
    print("잘못된 JSON:", e.lineno, e.colno)
