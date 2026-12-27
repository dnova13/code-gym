#include <functional>
#include <iostream>
#include <vector>

int count_queens(int n) {
    // <solve> return -1;
    std::vector<char> column(n), sum(2 * n), diff(2 * n); // 칸, 줄 + 칸, 줄 - 칸마다 쓰고 있는지
    std::function<int(int)> place = [&](int row) {
        if (row == n) return ⟦1⟧;
        int count = 0;
        for (int x = 0; x < n; x++) {
            if (column[x] || ⟦sum[row + x]⟧ || diff[row - x + n]) continue;
            column[x] = sum[row + x] = diff[row - x + n] = true;
            count += ⟦place(row + 1)⟧;
            column[x] = sum[row + x] = diff[row - x + n] = ⟦false⟧;
        }
        return count;
    };
    return place(0);
    // <end>
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    int n;
    std::cin >> n;
    std::cout << count_queens(n) << "\n";
}
