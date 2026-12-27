#include <stdio.h>
#include <stdlib.h>

/* target 이상이 처음 나오는 위치 */
int lower_bound(const int *nums, int n, int target) {
    // <solve> return 0;
    int lo = 0, hi = n;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (⟦nums[mid] < target⟧) lo = mid + 1;
        else hi = ⟦mid⟧;
    }
    return lo;
    // <end>
}

int main(void) {
    int n, q, x;
    if (scanf("%d %d", &n, &q) != 2) return 1;
    int *nums = malloc(n * sizeof *nums);
    for (int i = 0; i < n; i++) scanf("%d", &nums[i]);
    while (q-- > 0 && scanf("%d", &x) == 1) {
        printf("%d\n", lower_bound(nums, n, ⟦x + 1⟧) - lower_bound(nums, n, x));
    }
    free(nums);
    return 0;
}
