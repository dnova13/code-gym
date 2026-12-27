import sys


def finish_time(time: list[int], rules: list[list[int]]) -> int:
    # <solve> return -1
    n = len(time)
    after = [[] for _ in range(n + 1)]
    left = [0] * (n + 1)  # 아직 안 끝난 앞일의 수
    start = [0] * (n + 1)  # 시작할 수 있는 가장 이른 때
    for a, b in rules:
        after[a].append(b)
        left[b] += 1
    ready = [i for i in range(1, n + 1) if ⟦left[i] == 0⟧]
    answer = 0
    for now in ready:  # 도는 동안 뒤에 붙은 것도 이어서 본다
        end = ⟦start[now] + time[now - 1]⟧
        answer = max(answer, end)
        for nxt in after[now]:
            start[nxt] = ⟦max(start[nxt], end)⟧  # 가장 늦게 끝나는 앞일을 기다린다
            left[nxt] -= 1
            if ⟦left[nxt] == 0⟧:
                ready.append(nxt)
    return answer
    # <end>


data = iter(sys.stdin.read().split())
n = int(next(data))
m = int(next(data))
time = [int(next(data)) for _ in range(n)]
rules = [[int(next(data)) for _ in range(2)] for _ in range(m)]
print(finish_time(time, rules))
