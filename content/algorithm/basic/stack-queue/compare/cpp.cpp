#include <iostream>
#include <queue>

int last_person(int n, int k) {
    std::queue<int> line; // 둥글게 앉아 k번째마다 나간다
    for (int i = 1; i <= n; i++) line.push(i);
    while (line.size() > 1) {
        for (int i = 1; i < k; i++) {
            line.push(line.front()); // 맨 뒤로 보낸다
            line.pop(); // pop은 값을 돌려주지 않는다
        }
        line.pop();
    }
    return line.front();
}

int main() {
    std::cout << last_person(7, 3) << "\n";
}
