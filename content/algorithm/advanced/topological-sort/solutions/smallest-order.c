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

/* 기다리는 일 목록: first[일]에서 시작해 following을 따라간다 */
static int first[10000], following[50000], left[10000];

int smallest_order(int n, int m, int rules[][2], int *out) {
    // <solve> return 0;
    for (int i = 0; i < n; i++) first[i] = -1;
    for (int i = 0; i < m; i++) {
        int a = rules[i][0], b = rules[i][1];
        following[i] = first[a]; // b는 rules[i][1]에 그대로 있다
        first[a] = i;
        ⟦left[b]++⟧;
    }
    for (int i = 0; i < n; i++) if (left[i] == 0) push(i, i); // 번호를 비용으로 쓰면 항상 가장 작은 번호가 나온다
    int count = 0;
    while (⟦heap_size > 0⟧) {
        int at = ⟦pop()⟧.at;
        out[count++] = at;
        for (int e = first[at]; e != -1; e = following[e]) {
            int b = rules[e][1];
            if (⟦--left[b] == 0⟧) push(b, b);
        }
    }
    if (⟦count == n⟧) return n;
    out[0] = -1;
    return 1;
    // <end>
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    int m;
    if (scanf("%d", &m) != 1) return 1;
    int (*rules)[2] = calloc(m + 1, sizeof *rules);
    for (int i = 0; i < m; i++) {
        for (int j = 0; j < 2; j++) {
            if (scanf("%d", &rules[i][j]) != 1) return 1;
        }
    }
    int *out = calloc(n + 1, sizeof *out);
    int count = smallest_order(n, m, rules, out);
    for (int i = 0; i < count; i++) printf("%d ", out[i]);
    printf("\n");
    free(rules);
    free(out);
    return 0;
}
