**숫자를 그림으로 바꿔 한눈에 보는 것.** Matplotlib은 파이썬에서 가장 널리 쓰는 그래프 도구입니다. 그린 그래프는 실행 결과에 바로 보입니다.

## 구성

```text
Figure (종이 한 장)
└── Axes (그래프 하나. 여러 개를 넣을 수 있다)
    ├── 제목        ax.set_title("월별 매출")
    ├── 축 이름     ax.set_xlabel("월"), ax.set_ylabel("매출")
    ├── 선, 막대    ax.plot(...), ax.bar(...)
    └── 범례        ax.legend()
```

`fig, ax = plt.subplots()`로 시작하는 방법을 권합니다. `plt.plot()`처럼 바로 그릴 수도 있지만, 그래프가 여러 개면 어디에 그리는지 헷갈립니다.

```python-ai run
import matplotlib.pyplot as plt

fig, ax = plt.subplots(figsize=(6, 3))
ax.plot([1, 2, 3, 4], [10, 25, 18, 30], marker="o", label="서울")
ax.plot([1, 2, 3, 4], [8, 12, 20, 22], marker="o", label="부산")
ax.set_title("월별 매출")
ax.set_xlabel("월")
ax.legend()
plt.show()
```

## 무엇을 보여 줄지로 고르기

| 보여 줄 것 | 그래프 | 코드 |
|---|---|---|
| 시간에 따른 변화 | 선 | `ax.plot(x, y)` |
| 항목끼리 크기 비교 | 막대 | `ax.bar(이름, 값)` |
| 두 숫자의 관계 | 점 | `ax.scatter(x, y)` |
| 값이 어떻게 퍼져 있나 | 히스토그램 | `ax.hist(값, bins=20)` |
| 표 전체의 크고 작음 | 색 지도 | `ax.imshow(표)` |

## 여러 개 나란히

`fig, axes = plt.subplots(1, 2)`는 그래프 두 개를 만들고, `axes[0]`, `axes[1]`에 각각 그립니다.

## pandas에서 바로

`df.plot(x="월", y="매출")`, `df["나이"].plot.hist()`처럼 표에서 바로 그릴 수 있습니다. `ax=ax`를 주면 만들어 둔 자리에 그립니다.

## 자주 하는 실수

- **`plt.show()` 다음에 제목을 붙입니다.** 이미 보여 준 뒤라 반영되지 않습니다.
- **막대그래프의 세로축을 0이 아닌 곳에서 시작합니다.** 차이가 실제보다 커 보입니다.
- **축 이름과 단위가 없습니다.** 나중에 보면 무슨 그래프인지 알 수 없습니다.
- **선이 여러 개인데 `label`이나 `legend()`를 빼먹습니다.**
