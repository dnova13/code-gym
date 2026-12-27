def power(base: int, exp: int) -> int:
    if exp == 0:  # 멈추는 조건
        return 1
    half = power(base, exp // 2)  # 절반으로 줄인다
    return half * half if exp % 2 == 0 else half * half * base


print(power(3, 13))
