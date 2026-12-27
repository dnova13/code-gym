def add(a: int, b: int) -> int:
    return a + b

def greet(name: str, prefix: str = "안녕") -> str:
    return f"{prefix}, {name}"

def total(*nums: int, unit: str = "") -> str:  # * 뒤의 인자는 이름으로만 넘긴다
    return f"{sum(nums)}{unit}"

def min_max(nums: list[int]) -> tuple[int, int]:
    return min(nums), max(nums)

print(add(2, 3), total(1, 2, 3, unit="원"))
print(greet("kim"), greet(prefix="반가워", name="lee"))
low, high = min_max([3, 1, 2])
print(low, high)
nums = [1, 2]
print(add(*nums))  # 리스트를 펼쳐서 넘기기
