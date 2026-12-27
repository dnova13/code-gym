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

/* 두 값을 숫자 하나로 합친다: 급할수록, 먼저 왔을수록 작은 수 */
#define BASE 1000000L

int main(void) {
    int n, kind, p;
    long last_id = 0;
    if (scanf("%d", &n) != 1) return 1;
    Heap h = {malloc((n + 1) * sizeof(long)), 0};
    // <solve> (void)kind; (void)p; (void)last_id;
    while (n-- > 0 && scanf("%d", &kind) == 1) {
        if (kind == 1) {
            if (scanf("%d", &p) != 1) break;
            heap_push(&h, ⟦(1000 - p)⟧ * BASE + ⟦++last_id⟧);
        } else {
            printf("%ld\n", h.size == 0 ? 0 : heap_pop(&h) ⟦%⟧ BASE);
        }
    }
    // <end>
    free(h.items);
    return 0;
}
