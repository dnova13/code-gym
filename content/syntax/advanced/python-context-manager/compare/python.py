from contextlib import contextmanager, suppress


class Door:
    def __enter__(self):
        print("문 열기")
        return self

    def __exit__(self, exc_type, exc, tb):
        print("문 닫기", exc_type.__name__ if exc_type else "정상")
        return False  # 에러를 삼키지 않는다


@contextmanager
def light():
    print("불 켜기")
    try:
        yield
    finally:
        print("불 끄기")


with Door(), light():
    print("방에서 일하기")

with suppress(ValueError):  # 이 에러는 무시
    with Door():
        int("abc")
