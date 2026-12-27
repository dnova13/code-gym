#include <iostream>
#include <unordered_map>
#include <vector>

int count_sum(const std::vector<int>& a, int k) {
    std::unordered_map<int, int> seen{{0, 1}}; // 맨 앞의 0도 한 번 나온 것이다
    int sum = 0, count = 0;
    for (int x : a) {
        sum += x;
        if (auto it = seen.find(sum - k); it != seen.end()) count += it->second; // sum - 앞의 합 = k
        seen[sum]++;
    }
    return count;
}

int main() {
    std::cout << count_sum({1, 2, -1, 1, 2}, 3) << "\n";
}
