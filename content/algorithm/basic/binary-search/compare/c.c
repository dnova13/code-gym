#include <stdio.h>
#include <stdlib.h>

int compare(const void *a, const void *b) {
    int x = *(const int *)a, y = *(const int *)b;
    return (x > y) - (x < y);
}

int main(void) {
    int nums[] = {1, 3, 5, 7};
    int key = 5;
    int *found = bsearch(&key, nums, 4, sizeof nums[0], compare);
    printf("%td\n", found ? found - nums : -1);  // 포인터를 빼면 위치
    return 0;
}
