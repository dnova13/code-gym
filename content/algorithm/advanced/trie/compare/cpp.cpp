#include <iostream>
#include <map>
#include <memory>
#include <string>
#include <vector>

struct Node {
    std::map<char, std::unique_ptr<Node>> next;
    bool end = false; // 단어가 여기서 끝나나
};

std::vector<int> has_words(const std::vector<std::string>& words, const std::vector<std::string>& asked) {
    Node root;
    for (const auto& word : words) { // 넣기: 없으면 만들며 내려간다
        Node* node = &root;
        for (char c : word) {
            auto& child = node->next[c];
            if (!child) child = std::make_unique<Node>();
            node = child.get();
        }
        node->end = true;
    }
    std::vector<int> found;
    for (const auto& word : asked) { // 찾기: 만들지 않고 내려간다
        const Node* node = &root;
        for (char c : word) {
            if (!node) break;
            auto it = node->next.find(c);
            node = it == node->next.end() ? nullptr : it->second.get();
        }
        found.push_back(node && node->end);
    }
    return found;
}

int main() {
    for (const auto& x : has_words({"to", "tea", "ten"}, {"tea", "te", "tent"})) std::cout << x << " ";
    std::cout << "\n";
}
