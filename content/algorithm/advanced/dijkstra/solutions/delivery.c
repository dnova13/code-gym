#include <limits.h>
#include <stdio.h>
#include <stdlib.h>

/* 비용이 가장 작은 것부터 꺼내는 힙. C에는 힙이 없어서 직접 만든다 */
typedef struct {
    int cost, at;
} Item;
static Item heap[200001];
static int heap_size = 0;

void push(int cost, int at) {
    int i = heap_size++;
    for (; i > 0 && heap[(i - 1) / 2].cost > cost; i = (i - 1) / 2) heap[i] = heap[(i - 1) / 2];
    heap[i] = (Item){cost, at};
}

Item pop(void) {
    Item top = heap[0], last = heap[--heap_size];
    int i = 0;
    while (2 * i + 1 < heap_size) {
        int child = 2 * i + 1;
        if (child + 1 < heap_size && heap[child + 1].cost < heap[child].cost) child++;
        if (heap[child].cost >= last.cost) break;
        heap[i] = heap[child];
        i = child;
    }
    heap[i] = last;
    return top;
}

/* 이웃 목록: first[점]에서 시작해 following을 따라간다 */
static int first[10000], following[100000], target[100000], weight[100000];

void add_road(int id, int from, int to, int time) {
    target[id] = to;
    weight[id] = time;
    following[id] = first[from];
    first[from] = id;
}

void delivery_times(int n, int m, int roads[][3], int *out) {
    // <solve> for (int i = 0; i < n; i++) out[i] = -1;
    for (int i = 0; i < n; i++) first[i] = -1;
    for (int i = 0; i < m; i++) {
        int a = roads[i][0], b = roads[i][1], time = roads[i][2];
        add_road(2 * i, a, b, time);
        add_road(2 * i + 1, ⟦b, a⟧, time);
    }
    for (int i = 0; i < n; i++) out[i] = INT_MAX;
    out[0] = 0;
    push(0, 0);
    while (heap_size > 0) {
        Item now = ⟦pop()⟧;
        if (⟦now.cost > out[now.at]⟧) continue; // 낡은 것은 버린다
        for (int e = first[now.at]; e != -1; e = following[e]) {
            int to = target[e], time = now.cost + weight[e];
            if (⟦time < out[to]⟧) {
                out[to] = time;
                push(⟦time, to⟧);
            }
        }
    }
    for (int i = 0; i < n; i++) if (out[i] == INT_MAX) out[i] = -1;
    // <end>
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    int m;
    if (scanf("%d", &m) != 1) return 1;
    int (*roads)[3] = calloc(m + 1, sizeof *roads);
    for (int i = 0; i < m; i++) {
        for (int j = 0; j < 3; j++) {
            if (scanf("%d", &roads[i][j]) != 1) return 1;
        }
    }
    int *out = calloc(n + 1, sizeof *out);
    delivery_times(n, m, roads, out);
    for (int i = 0; i < n; i++) printf("%d ", out[i]);
    printf("\n");
    free(roads);
    free(out);
    return 0;
}
