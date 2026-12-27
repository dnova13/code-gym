#include <stdio.h>

int longest_growth(int n, const int *a) {
    int dp[64], best = 0; // dp[i]: a[i]로 끝나는 가장 긴 길이
    for (int i = 0; i < n; i++) {
        dp[i] = 1; // 나 혼자
        for (int j = 0; j < i; j++) { // 앞에 있는 더 작은 값 뒤에 붙는다
            if (a[j] < a[i] && dp[j] + 1 > dp[i]) dp[i] = dp[j] + 1;
        }
        if (dp[i] > best) best = dp[i];
    }
    return best;
}

int main(void) {
    int a[] = {3, 1, 4, 1, 5, 9, 2, 6};
    int n = 8;
    printf("%d\n", longest_growth(n, a));
    return 0;
}
