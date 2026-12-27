#include <concepts>
#include <iostream>
#include <string>
#include <vector>

template <typename T>
class Box {
public:
    explicit Box(T value) : value_(std::move(value)) {}
    const T& get() const { return value_; }

    template <typename F>
    auto map(F f) const { return Box<decltype(f(value_))>(f(value_)); }

private:
    T value_;
};

template <std::totally_ordered T> // 비교할 수 있는 타입만 (C++20 concept)
T biggest(const std::vector<T>& items) {
    T best = items[0];
    for (const T& item : items)
        if (item > best) best = item;
    return best;
}

template <typename T, int N> // 숫자도 빈칸으로 둘 수 있다
struct Fixed {
    T data[N];
    constexpr int size() const { return N; }
};

int main() {
    std::cout << Box(3).map([](int n) { return "숫자 " + std::to_string(n); }).get() << "\n";
    std::cout << biggest<int>({3, 9, 4}) << " " << biggest<std::string>({"b", "a"}) << "\n";
    std::cout << Fixed<double, 4>{}.size() << "\n";
}
