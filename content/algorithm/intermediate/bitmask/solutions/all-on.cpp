#include <iostream>
#include <string>
#include <vector>

int fewest_switches(int n, const std::vector<std::string>& switches) {
    // <solve> return -1;
    int m = switches.size(), all = ⟦(1 << n) - 1⟧, best = -1; // all: n개가 모두 켜진 모습
    std::vector<int> light;
    for (const auto& s : switches) light.push_back(std::stoi(s, nullptr, ⟦2⟧)); // 2진수로 읽는다
    for (int pick = 0; pick < ⟦1 << m⟧; pick++) { // 누를 스위치를 고르는 모든 방법
        int on = 0, count = 0;
        for (int i = 0; i < m; i++) {
            if (⟦pick >> i & 1⟧) {
                on ⟦^=⟧ light[i]; // 켜진 것은 꺼지고 꺼진 것은 켜진다
                count++;
            }
        }
        if (on == all && (best < 0 || count < best)) best = count;
    }
    return best;
    // <end>
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    int n;
    std::cin >> n;
    int m;
    std::cin >> m;
    std::vector<std::string> switches(m);
    for (auto& x : switches) std::cin >> x;
    std::cout << fewest_switches(n, switches) << "\n";
}
