#include <iostream>
#include <memory>
#include <utility>
#include <vector>

struct Node {
    int value;
    std::unique_ptr<Node> next; // 다음 것을 소유한다
};

int middle(const std::vector<int>& a) {
    std::unique_ptr<Node> head;
    for (auto it = a.rbegin(); it != a.rend(); ++it) head.reset(new Node{*it, std::move(head)}); // 뒤에서부터 잇는다
    const Node *slow = head.get(), *fast = head.get();
    while (fast && fast->next) { // 토끼는 두 칸, 거북이는 한 칸
        slow = slow->next.get();
        fast = fast->next->next.get();
    }
    return slow->value;
}

int main() {
    std::cout << middle({1, 2, 3, 4, 5}) << "\n";
}
