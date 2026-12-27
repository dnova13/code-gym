#include <stdio.h>

// 기본 제공이 없어서 직접 만든다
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

int main(void) {
    long items[8];
    Heap h = {items, 0};
    int nums[] = {5, 1, 3, 2};
    for (int i = 0; i < 4; i++) heap_push(&h, nums[i]);
    printf("%ld\n", h.items[0]);
    while (h.size > 0) printf("%ld ", heap_pop(&h));
    printf("\n");
    return 0;
}
