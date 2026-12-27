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

int cheapest_walk(int h, int w, int g[h][w]) {
    // <solve> return -1;
    static int dist[40000];
    for (int i = 0; i < h * w; i++) dist[i] = INT_MAX;
    dist[0] = ⟦g[0][0]⟧;
    push(dist[0], 0);
    const int dy[] = {0, 1, 0, -1}, dx[] = {1, 0, -1, 0};
    while (heap_size > 0) {
        Item now = pop();
        if (⟦now.cost > dist[now.at]⟧) continue;
        for (int d = 0; d < 4; d++) {
            int y = now.at / w + dy[d], x = now.at % w + dx[d];
            if (y < 0 || y >= h || x < 0 || x >= w) continue;
            int to = ⟦y * w + x⟧, next = ⟦now.cost + g[y][x]⟧;
            if (next < dist[to]) {
                dist[to] = next;
                push(⟦next, to⟧);
            }
        }
    }
    return dist[h * w - 1];
    // <end>
}

int main(void) {
    int h;
    if (scanf("%d", &h) != 1) return 1;
    int w;
    if (scanf("%d", &w) != 1) return 1;
    int (*g)[w] = calloc(h + 1, sizeof *g);
    for (int i = 0; i < h; i++) {
        for (int j = 0; j < w; j++) {
            if (scanf("%d", &g[i][j]) != 1) return 1;
        }
    }
    printf("%d\n", cheapest_walk(h, w, g));
    free(g);
    return 0;
}
