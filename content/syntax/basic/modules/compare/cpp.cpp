#include <cmath>
#include <filesystem>
#include <iostream>

namespace fs = std::filesystem; // 별명

namespace shop {
int with_tax(int won); // 헤더에는 이렇게 선언만 둔다
}

namespace { // 이름 없는 namespace는 이 파일에서만 보인다
constexpr double RATE = 0.1;
}

int shop::with_tax(int won) { return static_cast<int>(std::lround(won * (1 + RATE))); }

int main() {
    using std::cout; // 하나만 줄여 쓰기
    cout << std::sqrt(16) << "\n";
    cout << fs::path("memo.txt").extension().string() << "\n";
    cout << shop::with_tax(1000) << "\n";
}
