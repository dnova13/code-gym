#include <iostream>
#include <memory>
#include <string>
#include <vector>

struct Node {
    std::string name;
    std::unique_ptr<Node> next; // 다음 것을 소유한다
    ~Node() { std::cout << name << " 정리\n"; }
};

std::unique_ptr<Node> make_list() {
    auto head = std::make_unique<Node>("a");
    head->next = std::make_unique<Node>("b");
    return head; // 함수 밖으로 넘겨준다
}

int main() {
    {
        auto list = make_list();
        std::cout << list->name << " " << list->next->name << "\n";
    } // 여기서 모두 자동으로 돌려준다

    std::vector<int> v;
    std::size_t last = 0;
    for (int i = 0; i < 20; i++) {
        v.push_back(i);
        if (v.capacity() != last) std::cout << (last = v.capacity()) << " "; // 두 배씩 커진다
    }
    std::cout << "\n";
}
