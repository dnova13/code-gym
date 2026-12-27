#include <array>
#include <iostream>
#include <string>
#include <vector>

int typing_cost(const std::vector<std::string>& words) {
    // <solve> return -1;
    std::vector<std::array<int, 26>> next(1); // next[노드][글자]: 아래 노드의 번호. 0은 없음
    std::vector<int> passed(1); // 이 노드를 지나간 단어 수
    for (const auto& word : words) {
        int node = 0;
        for (char c : word) {
            if (⟦next[node][c - 'a'] == 0⟧) {
                next[node][c - 'a'] = next.size();
                next.push_back({});
                passed.push_back(0);
            }
            node = next[node][c - 'a'];
            ⟦passed[node]++⟧;
        }
    }
    int total = 0;
    for (const auto& word : words) {
        int node = 0;
        for (char c : word) {
            node = ⟦next[node][c - 'a']⟧;
            ⟦total++⟧;
            if (⟦passed[node] == 1⟧) break; // 여기서부터는 나 혼자다
        }
    }
    return total;
    // <end>
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    int n;
    std::cin >> n;
    std::vector<std::string> words(n);
    for (auto& x : words) std::cin >> x;
    std::cout << typing_cost(words) << "\n";
}
