#include <iostream>
#include <memory>
#include <vector>

struct Node {
    int value;
    std::unique_ptr<Node> left, right;
};

void insert(std::unique_ptr<Node>& node, int value) {
    if (!node) node = std::make_unique<Node>(value);
    else if (value < node->value) insert(node->left, value); // 작으면 왼쪽
    else insert(node->right, value); // 크면 오른쪽
}

/** 왼쪽 → 나 → 오른쪽 순서로 적으면 정렬된 순서가 된다 */
void walk(const std::unique_ptr<Node>& node, std::vector<int>& out) {
    if (!node) return;
    walk(node->left, out);
    out.push_back(node->value);
    walk(node->right, out);
}

std::vector<int> sorted_order(const std::vector<int>& a) {
    std::unique_ptr<Node> root;
    for (int x : a) insert(root, x);
    std::vector<int> out;
    walk(root, out);
    return out;
}

int main() {
    std::vector<int> a = {5, 3, 8, 1, 4};
    for (int x : sorted_order(a)) std::cout << x << " ";
    std::cout << "\n";
}
