#include <stdio.h>

int stairs(int n) {
    int ways[64] = {1}; // ways[i]: i칸을 오르는 방법의 수. 나머지는 0
    for (int i = 1; i <= n; i++) {
        ways[i] = ways[i - 1] + (i >= 2 ? ways[i - 2] : 0); // 마지막에 한 칸 또는 두 칸
    }
    return ways[n];
}

int main(void) {
    int n = 10;
    printf("%d\n", stairs(n));
    return 0;
}
