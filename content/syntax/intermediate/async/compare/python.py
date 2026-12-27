import asyncio


async def load(id: int) -> int:
    await asyncio.sleep(0.1)
    return id * 10


async def main():
    a, b = await asyncio.gather(load(1), load(2))  # 동시에 실행
    print(a + b)

    task = asyncio.create_task(load(3))  # 먼저 시작해 두고
    print("다른 일")
    print(await task)                    # 나중에 기다린다


asyncio.run(main())
