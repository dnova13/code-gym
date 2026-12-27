import threading
import time
from concurrent.futures import ThreadPoolExecutor

def download(name: str) -> str:
    time.sleep(0.1)  # 기다리는 동안 GIL을 내려놓는다
    return f"{name} 완료"

start = time.perf_counter()
with ThreadPoolExecutor(max_workers=5) as pool:
    results = list(pool.map(download, "abcde"))  # 넣은 순서대로 받는다
elapsed = time.perf_counter() - start
print(results)
print("차례로 하면 0.5초, 동시에 하면", "0.3초 미만" if elapsed < 0.3 else "느림")

count = 0
lock = threading.Lock()

def add() -> None:
    global count
    for _ in range(10_000):
        with lock:  # 읽고, 더하고, 쓰는 동안 지킨다
            count += 1

threads = [threading.Thread(target=add) for _ in range(4)]
for t in threads: t.start()
for t in threads: t.join()
print(count)
