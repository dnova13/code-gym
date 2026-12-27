#include <functional>
#include <iostream>
#include <queue>
#include <utility>
#include <vector>

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    int n;
    std::cin >> n;
    // <solve>
    using Ticket = std::pair<int, int>;  // (급한 정도의 반대 부호, 번호)
    std::priority_queue<Ticket, std::vector<Ticket>, std::⟦greater⟧<Ticket>> waiting;
    int last_id = 0;
    while (n-- > 0) {
        int kind, p;
        std::cin >> kind;
        if (kind == 1) {
            std::cin >> p;
            waiting.push({⟦-p⟧, ++last_id});
        } else if (waiting.empty()) {
            std::cout << 0 << "\n";
        } else {
            std::cout << waiting.top().⟦second⟧ << "\n";
            waiting.pop();
        }
    }
    // <end>
}
