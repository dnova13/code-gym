#include <iostream>
#include <stdexcept>
#include <string>
#include <utility>

char grade(int score) {
    if (score < 0 || score > 100) throw std::out_of_range("점수는 0~100");
    return score >= 90 ? 'A' : score >= 80 ? 'B' : 'C';
}

template <typename T>
void check(const std::string& name, const T& actual, const T& expected) {
    if (actual == expected) std::cout << "통과 " << name << "\n";
    else std::cout << "실패 " << name << ": " << expected << " 이어야 하는데 " << actual << "\n";
}

int main() {
    // 표로 적기: 경계인 89와 90을 꼭 넣는다
    for (auto [score, want] : {std::pair{100, 'A'}, {90, 'A'}, {89, 'B'}, {0, 'C'}}) {
        check(std::to_string(score) + "점", grade(score), want);
    }
    bool thrown = false; // 예외가 나는지도 확인한다
    try {
        grade(101);
    } catch (const std::out_of_range&) {
        thrown = true;
    }
    check("101점은 예외", thrown, true);
}
