#include <stdio.h>
#include <stdlib.h>

/* 가장 작은 값이 items[0]에 오는 힙 */
typedef struct {
    long *items;
    int size;
} Heap;

void heap_push(Heap *h, long value) {
    // <solve> (void)value;
    int i = h->size++;
    while (i > 0 && ⟦h->items[(i - 1) / 2] > value⟧) {
        h->items[i] = h->items[(i - 1) / 2];
        i = ⟦(i - 1) / 2⟧;
    }
    h->items[i] = value;
    // <end>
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

int main(void) {
    int n, k;
    long x;
    if (scanf("%d %d", &n, &k) != 2) return 1;
    Heap h = {calloc(k + 1, sizeof(long)), 0};
    for (int i = 0; i < n && scanf("%ld", &x) == 1; i++) {
        heap_push(&h, x);
        if (h.size > ⟦k⟧) heap_pop(&h);
    }

    int count = h.size;
    long *result = calloc(k + 1, sizeof(long));
    for (int i = count - 1; i >= 0; i--) result[i] = heap_pop(&h);
    for (int i = 0; i < count; i++) printf("%ld ", result[i]);
    printf("\n");
    free(result);
    free(h.items);
    return 0;
}
