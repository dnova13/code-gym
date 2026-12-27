#include <iostream>
#include <string>
#include <vector>

// <solve> std::vector<std::string> move_tower(int n) {
// <solve>     return {};
// <solve> }
void move(int count, int from, int to, std::vector<std::string>& moves) {
    if (count == ⟦0⟧) return;
    int rest = ⟦6 - from - to⟧; // 남는 막대
    move(count - 1, from, ⟦rest⟧, moves);
    moves.push_back(std::to_string(from) + ">" + std::to_string(to));
    move(count - 1, ⟦rest⟧, to, moves);
}

std::vector<std::string> move_tower(int n) {
    std::vector<std::string> moves;
    move(n, 1, 3, moves);
    return moves;
}
// <end>

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    int n;
    std::cin >> n;
    for (const auto& x : move_tower(n)) std::cout << x << "\n";
}
