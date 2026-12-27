#include <stdio.h>

int add(int a, int b); // 원형: 아래에 정의한 함수를 미리 알린다

// 여러 값은 포인터 인자에 적어 준다
void min_max(const int *nums, int count, int *min, int *max) {
    *min = *max = nums[0];
    for (int i = 1; i < count; i++) {
        if (nums[i] < *min) *min = nums[i];
        if (nums[i] > *max) *max = nums[i];
    }
}

int main(void) {
    int nums[] = {3, 1, 2};
    int low, high;
    min_max(nums, 3, &low, &high); // 주소를 넘긴다
    printf("%d %d %d\n", add(2, 3), low, high);
    return 0;
}

int add(int a, int b) {
    return a + b;
}
