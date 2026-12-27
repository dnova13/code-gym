from dataclasses import dataclass

@dataclass
class User:
    name: str
    city: str | None = None

def find(user_id: int) -> User | None:
    return {1: User("kim", "서울"), 2: User("lee")}.get(user_id)

for user_id in range(1, 4):
    user = find(user_id)
    if user is None:  # None은 is로 확인한다
        print(user_id, "없는 사용자")
        continue
    city = user.city if user.city is not None else "모름"
    print(user_id, user.name, city)
