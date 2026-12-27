#include <stdbool.h>
#include <stdio.h>

// <solve> int count_queens(int n) {
// <solve>     return -1;
// <solve> }
static bool column[16], sum[32], diff[32]; // 칸, 줄 + 칸, 줄 - 칸마다 쓰고 있는지

int place(int row, int n) {
    if (row == n) return ⟦1⟧;
    int count = 0;
    for (int x = 0; x < n; x++) {
        if (column[x] || ⟦sum[row + x]⟧ || diff[row - x + n]) continue;
        column[x] = sum[row + x] = diff[row - x + n] = true;
        count += ⟦place(row + 1, n)⟧;
        column[x] = sum[row + x] = diff[row - x + n] = ⟦false⟧;
    }
    return count;
}

int count_queens(int n) {
    return place(⟦0⟧, n);
}
// <end>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    printf("%d\n", count_queens(n));
    return 0;
}
