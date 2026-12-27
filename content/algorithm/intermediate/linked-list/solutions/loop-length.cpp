#include <iostream>
#include <vector>

int loop_length(const std::vector<int>& next) {
    // <solve> return -1;
    int slow = 0, fast = 0;
    do {
        if (fast == -1 || ⟦next[fast] == -1⟧) return 0; // 밖으로 나갔다
        slow = next[slow];
        fast = ⟦next[next[fast]]⟧;
    } while (⟦slow != fast⟧);

    int count = 1;
    for (int at = next[slow]; at != ⟦slow⟧; at = next[at]) count++;
    return count;
    // <end>
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    int n;
    std::cin >> n;
    std::vector<int> next(n);
    for (auto& x : next) std::cin >> x;
    std::cout << loop_length(next) << "\n";
}
