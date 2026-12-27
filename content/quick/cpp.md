```cpp run
#include <algorithm>
#include <iostream>
#include <string>
#include <vector>

int main() {
    // 타입 변환
    int n = std::stoi("42");                    // 실패하면 std::invalid_argument
    std::string s = std::to_string(n);
    double avg = static_cast<double>(7) / 2;    // 나누기 전에 바꾼다

    // 람다: []에 적은 바깥 변수만 쓸 수 있다
    int rate = 2;
    auto copy = [rate](int x) { return x * rate; };   // 지금 값을 복사
    auto ref = [&rate](int x) { return x * rate; };   // 원래 변수를 본다
    rate = 3;

    std::vector<int> v{1, 3, 2};
    std::sort(v.begin(), v.end(), [](int a, int b) { return a > b; });
    std::cout << s << " " << avg << " " << copy(10) << " " << ref(10) << " " << v[0] << "\n";
}
```

> 지금은 준비된 핵심 주제만 담았습니다. 주제가 늘어나면 이 요약도 함께 늘어납니다.
