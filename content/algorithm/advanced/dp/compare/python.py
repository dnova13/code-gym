from functools import cache


def stairs(n: int) -> int:
    @cache  # 한 번 구한 답을 적어 둔다
    def ways(i: int) -> int:  # i칸을 오르는 방법의 수
        if i <= 1:
            return 1
        return ways(i - 1) + ways(i - 2)  # 마지막에 한 칸 또는 두 칸

    return ways(n)


print(stairs(10))
