#include <stdio.h>
#include <stdlib.h>

/* 가장 작은 값이 먼저 나오는 힙 */
typedef struct {
    long *items;
    int size;
} Heap;

void heap_push(Heap *h, long value) {
    int i = h->size++;
    while (i > 0 && h->items[(i - 1) / 2] > value) {
        h->items[i] = h->items[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    h->items[i] = value;
}

long heap_pop(Heap *h) {
    long top = h->items[0];
    long last = h->items[--h->size];
    int i = 0;
    for (;;) {
        int child = 2 * i + 1;
        if (child >= h->size) break;
        if (child + 1 < h->size && h->items[child + 1] < h->items[child]) child++;
        if (last <= h->items[child]) break;
        h->items[i] = h->items[child];
        i = child;
    }
    h->items[i] = last;
    return top;
}

long merge_cost(Heap *h) {
    long cost = 0;
    // <solve> cost = -1;
    while (h->size > ⟦1⟧) {
        long a = heap_pop(h);
        long b = heap_pop(h);
        cost += a + b;
        ⟦heap_push(h, a + b)⟧;
    }
    // <end>
    return cost;
}

int main(void) {
    int n;
    long x;
    if (scanf("%d", &n) != 1) return 1;
    Heap h = {malloc(n * sizeof(long)), 0};
    for (int i = 0; i < n && scanf("%ld", &x) == 1; i++) heap_push(&h, x);
    printf("%ld\n", merge_cost(&h));
    free(h.items);
    return 0;
}
