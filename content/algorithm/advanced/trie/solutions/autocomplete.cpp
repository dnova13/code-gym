#include <array>
#include <iostream>
#include <string>
#include <vector>

// <solve> std::vector<int> count_prefixes(const std::vector<std::string>& words, const std::vector<std::string>& asked) {
// <solve>     return {};
// <solve> }
struct Node {
    std::array<int, 26> next{}; // 아래 노드의 번호. 0은 없음
    int count = 0; // 여기를 지나간 단어의 수
};

std::vector<int> count_prefixes(const std::vector<std::string>& words, const std::vector<std::string>& asked) {
    std::vector<Node> nodes(1); // 0번이 맨 위
    for (const auto& word : words) {
        int node = 0;
        for (char c : word) {
            if (nodes[node].next[c - 'a'] == 0) {
                nodes[node].next[c - 'a'] = static_cast<int>(⟦nodes.size()⟧);
                nodes.⟦emplace_back()⟧;
            }
            node = ⟦nodes[node].next[c - 'a']⟧;
            ⟦nodes[node].count++⟧;
        }
    }
    std::vector<int> out;
    for (const auto& prefix : asked) {
        int node = 0;
        bool found = true;
        for (char c : prefix) {
            node = nodes[node].next[c - 'a'];
            if (node == 0) {
                found = ⟦false⟧;
                break;
            }
        }
        out.push_back(found ? ⟦nodes[node].count⟧ : 0);
    }
    return out;
}
// <end>

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    int n;
    std::cin >> n;
    int q;
    std::cin >> q;
    std::vector<std::string> words(n);
    for (auto& x : words) std::cin >> x;
    std::vector<std::string> asked(q);
    for (auto& x : asked) std::cin >> x;
    for (const auto& x : count_prefixes(words, asked)) std::cout << x << "\n";
}
