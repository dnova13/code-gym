#include <stdbool.h>
#include <stdio.h>
#include <stdlib.h>

/* 값을 담는 해시 표. 0은 빈 자리이므로 1을 더해 담는다 */
enum { SIZE = 1 << 18 };
static int slots[SIZE];

/* 값이 있거나, 넣을 수 있는 빈 자리 */
int *find(int value) {
    unsigned at = (unsigned)value * 2654435769u >> 14;
    while (slots[at] != 0 && slots[at] != value + 1) at = (at + 1) & (SIZE - 1);
    return &slots[at];
}

bool contains(int value) { return value >= 0 && *find(value) != 0; }

int longest_streak(int n, const int *days) {
    // <solve> return -1;
    for (int i = 0; i < n; i++) *find(days[i]) = days[i] + 1;
    int best = 0;
    for (int i = 0; i < n; i++) {
        int day = days[i];
        if (contains(⟦day - 1⟧)) continue; // 시작하는 날에서만 센다
        int end = day;
        while (contains(⟦end + 1⟧)) end++;
        if (end - day + 1 > best) best = ⟦end - day + 1⟧;
    }
    return best;
    // <end>
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    int *days = calloc(n + 1, sizeof *days);
    for (int i = 0; i < n; i++) {
        if (scanf("%d", &days[i]) != 1) return 1;
    }
    printf("%d\n", longest_streak(n, days));
    free(days);
    return 0;
}
