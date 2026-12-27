#include <algorithm>
#include <compare>
#include <iostream>
#include <vector>

struct Vec {
    int x = 0, y = 0;

    Vec& operator+=(const Vec& o) { // 자신을 바꾸고 자신을 돌려준다
        x += o.x;
        y += o.y;
        return *this;
    }
    bool operator==(const Vec&) const = default;
};

Vec operator+(Vec a, const Vec& b) { return a += b; } // 복사본을 고쳐 돌려준다
Vec operator*(int k, const Vec& v) { return {k * v.x, k * v.y}; }
std::ostream& operator<<(std::ostream& out, const Vec& v) {
    return out << "(" << v.x << ", " << v.y << ")";
}

struct Version {
    int major, minor;
    auto operator<=>(const Version&) const = default; // 비교 여섯 개가 모두 생긴다
};

class Grid {
public:
    Grid(std::size_t w, std::size_t h) : w_(w), cells_(w * h) {}
    int& operator()(std::size_t x, std::size_t y) { return cells_[y * w_ + x]; } // 함수처럼 부른다
private:
    std::size_t w_;
    std::vector<int> cells_;
};

int main() {
    Vec a{1, 2}, b{3, 4};
    std::cout << a + b << " " << 2 * a << " " << (a == Vec{1, 2}) << "\n";

    std::vector<Version> v{{1, 10}, {1, 2}, {0, 9}};
    std::ranges::sort(v);
    std::cout << v[0].minor << " " << (v[1] < v[2]) << "\n";

    Grid g(3, 2);
    g(2, 1) = 7;
    std::cout << g(2, 1) << "\n";
}
