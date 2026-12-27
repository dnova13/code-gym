#include <algorithm>
#include <iostream>
#include <vector>

int longest_growth(const std::vector<int>& a) {
    std::vector<int> dp(a.size(), 1); // dp[i]: a[i]로 끝나는 가장 긴 길이. 나 혼자면 1
    for (size_t i = 0; i < a.size(); i++) {
        for (size_t j = 0; j < i; j++) { // 앞에 있는 더 작은 값 뒤에 붙는다
            if (a[j] < a[i]) dp[i] = std::max(dp[i], dp[j] + 1);
        }
    }
    return *std::max_element(dp.begin(), dp.end());
}

int main() {
    std::vector<int> a = {3, 1, 4, 1, 5, 9, 2, 6};
    std::cout << longest_growth(a) << "\n";
}
