import functools

def logged(f):
    @functools.wraps(f)  # 이름과 설명을 그대로 옮긴다
    def wrapper(*args, **kwargs):
        print(f"{f.__name__} 시작")
        result = f(*args, **kwargs)
        print(f"{f.__name__} 끝: {result}")
        return result
    return wrapper

def repeat(times):  # 인자가 있는 데코레이터는 한 겹 더 감싼다
    def decorator(f):
        @functools.wraps(f)
        def wrapper(*args, **kwargs):
            return [f(*args, **kwargs) for _ in range(times)]
        return wrapper
    return decorator

@logged
def add(a, b=1):
    return a + b

@repeat(3)
def hi():
    return "안녕"

add(1, b=2)
print(hi(), add.__name__)
