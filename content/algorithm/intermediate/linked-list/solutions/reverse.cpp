#include <iostream>
#include <vector>

struct Node {
    int value;
    Node* next;
};

std::vector<int> reversed(const std::vector<int>& a) {
    // <solve> return {};
    std::vector<Node> nodes; // 노드를 담아 두는 곳. 함수가 끝나면 함께 사라진다
    nodes.reserve(a.size());
    Node* head = nullptr;
    for (auto it = a.rbegin(); it != a.rend(); ++it) {
        nodes.push_back({*it, head});
        head = &nodes.back();
    }

    Node* prev = ⟦nullptr⟧;
    for (Node* node = head; node != nullptr;) {
        Node* next = ⟦node->next⟧;
        node->next = ⟦prev⟧;
        prev = ⟦node⟧;
        node = next;
    }

    std::vector<int> out;
    for (Node* node = ⟦prev⟧; node != nullptr; node = node->next) out.push_back(node->value);
    return out;
    // <end>
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    int n;
    std::cin >> n;
    std::vector<int> a(n);
    for (auto& x : a) std::cin >> x;
    for (const auto& x : reversed(a)) std::cout << x << " ";
    std::cout << "\n";
}
