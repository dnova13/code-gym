import heapq

heap = [5, 1, 3]
heapq.heapify(heap)          # 리스트를 힙으로 바꾼다
heapq.heappush(heap, 2)
print(heap[0])               # 보기만
print([heapq.heappop(heap) for _ in range(len(heap))])

tasks = [(-9, "마감"), (-1, "청소")]  # 큰 것부터: 부호를 바꿔 튜플로
heapq.heapify(tasks)
print(heapq.heappop(tasks)[1])
print(heapq.nlargest(2, [5, 1, 3]))
