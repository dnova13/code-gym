#include <array>
#include <iostream>
#include <span>
#include <string>
#include <vector>

int sum(std::span<const int> nums) { // 주소와 칸 수를 함께 받는다
    int total = 0;
    for (int n : nums) total += n;
    return total;
}

int main() {
    int raw[]{1, 2, 3};
    std::array<int, 3> fixed{4, 5, 6}; // 크기가 고정된 배열
    std::vector<int> grow{7, 8};       // 커질 수 있는 배열
    std::cout << sum(raw) << " " << sum(fixed) << " " << sum(grow) << "\n";

    std::vector<int> v;
    v.reserve(4); // 미리 자리를 잡으면 이사하지 않는다
    for (int i = 0; i < 4; i++) v.push_back(i);
    std::cout << v.size() << " " << v.capacity() << " " << (&v[1] - &v[0]) << "\n";

    std::string s = "hi";
    s += "!"; // 필요하면 알아서 커진다
    std::cout << s << " " << s.size() << " " << (s.c_str()[3] == '\0') << "\n";
}
