#include <stdio.h>
#include <stdlib.h>

/* 하루 최대 limit쪽일 때 걸리는 날짜 */
int days_needed(const int *pages, int n, int limit) {
    int days = 1, today = 0;
    for (int i = 0; i < n; i++) {
        if (today + pages[i] > limit) {
            days++;
            today = 0;
        }
        today += pages[i];
    }
    return days;
}

int smallest_limit(const int *pages, int n, int d) {
    int longest = 0, total = 0;
    for (int i = 0; i < n; i++) {
        if (pages[i] > longest) longest = pages[i];
        total += pages[i];
    }
    // <solve> return longest + total;
    int lo = ⟦longest⟧, hi = total;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (⟦days_needed(pages, n, mid) <= d⟧) hi = mid;
        else lo = ⟦mid + 1⟧;
    }
    return lo;
    // <end>
}

int main(void) {
    int n, d;
    if (scanf("%d %d", &n, &d) != 2) return 1;
    int *pages = malloc(n * sizeof *pages);
    for (int i = 0; i < n; i++) scanf("%d", &pages[i]);
    printf("%d\n", smallest_limit(pages, n, d));
    free(pages);
    return 0;
}
