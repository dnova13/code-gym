#include <stdbool.h>
#include <stdio.h>

int twice(int n) { return n * 2; }
bool is_even(int n) { return n % 2 == 0; }

// 함수를 넘겨 받아 모든 칸을 바꾼다
void map(const int *in, int *out, int count, int (*f)(int)) {
    for (int i = 0; i < count; i++) out[i] = f(in[i]);
}

// 고른 개수를 돌려준다
int filter(const int *in, int *out, int count, bool (*keep)(int)) {
    int kept = 0;
    for (int i = 0; i < count; i++) {
        if (keep(in[i])) out[kept++] = in[i];
    }
    return kept;
}

int main(void) {
    int nums[] = {1, 2, 3, 4};
    int out[4]; // 결과를 담을 곳을 미리 준비한다
    map(nums, out, 4, twice);
    for (int i = 0; i < 4; i++) printf("%d ", out[i]);
    printf("\n");

    int kept = filter(nums, out, 4, is_even);
    int sum = 0;
    for (int i = 0; i < kept; i++) sum += out[i];
    printf("%d개 합 %d\n", kept, sum);
    return 0;
}
