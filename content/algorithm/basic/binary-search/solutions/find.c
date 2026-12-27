#include <stdio.h>
#include <stdlib.h>

int find(const int *nums, int n, int target) {
    // <solve> return -1;
    int lo = 0, hi = n - 1;
    while (⟦lo <= hi⟧) {
        int mid = lo + (hi - lo) / 2;
        if (nums[mid] == target) return mid;
        if (nums[mid] < target) lo = ⟦mid + 1⟧;
        else hi = ⟦mid - 1⟧;
    }
    return -1;
    // <end>
}

int main(void) {
    int n, q, target;
    if (scanf("%d %d", &n, &q) != 2) return 1;
    int *nums = malloc(n * sizeof *nums);
    for (int i = 0; i < n; i++) scanf("%d", &nums[i]);
    while (q-- > 0 && scanf("%d", &target) == 1) printf("%d\n", find(nums, n, target));
    free(nums);
    return 0;
}
