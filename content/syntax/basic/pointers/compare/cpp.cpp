#include <iostream>
#include <string>

void swap(int& a, int& b) { // 참조: 부르는 쪽은 그냥 변수를 넘긴다
    int tmp = a;
    a = b;
    b = tmp;
}

void print(const std::string& text) { // 복사하지 않고 읽기만
    std::cout << text << "\n";
}

const int* find(const int* begin, const int* end, int target) { // 없을 수 있으면 포인터
    for (const int* p = begin; p != end; ++p)
        if (*p == target) return p;
    return nullptr;
}

int main() {
    int n = 10;
    int& r = n;   // n의 다른 이름
    int* p = &n;  // n의 주소
    r = 20;
    *p += 1;
    std::cout << n << " " << (&r == p) << "\n";

    int a = 1, b = 2;
    swap(a, b);
    std::cout << a << " " << b << "\n";
    print("복사하지 않는다");

    int nums[]{10, 20, 30};
    if (const int* found = find(nums, nums + 3, 20)) std::cout << found - nums << "\n";
}
