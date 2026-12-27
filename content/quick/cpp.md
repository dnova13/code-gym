## 변수·문자열·흐름

```cpp run
#include <iostream>
#include <string>

std::string grade(int score, int cut = 90) {   // 기본값은 뒤에서부터
    if (score >= cut) return "A";
    return score >= 70 ? "B" : "C";
}

int main() {
    const int fixed = 1;
    constexpr int size = 3;                    // 컴파일할 때 정해지는 값
    auto count = 0;                            // 타입을 알아서 정한다
    for (int i = 1; i <= size; ++i) count += i;
    for (char ch : std::string("ab")) std::cout << ch << ' ';   // 하나씩 꺼내기
    std::cout << count << ' ' << grade(85) << '\n';
    std::string s = "hello";
    std::cout << s.substr(0, 3) + "!" << ' ' << s.size() << ' '
              << (s.find("z") == std::string::npos) << ' ' << fixed << '\n';
}
```

## 모음·클래스·참조

```cpp run
#include <algorithm>
#include <iostream>
#include <map>
#include <string>
#include <utility>
#include <vector>

class Account {
public:
    explicit Account(std::string owner) : owner_(std::move(owner)) {}  // 초기화 목록
    void deposit(int amount) { balance_ += amount; }
    int balance() const { return balance_; }   // 고치지 않는 함수는 const
private:                                       // class는 기본이 private
    std::string owner_;
    int balance_ = 0;
};

void addOne(std::vector<int>& nums) { nums.push_back(1); }  // &면 원래 것을 고친다

int main() {
    std::vector<int> nums{3, 2};
    addOne(nums);
    std::sort(nums.begin(), nums.end());
    std::map<std::string, int> ages{{"kim", 20}};
    ++ages["lee"];                             // 없으면 0에서 시작
    for (const auto& [name, age] : ages) std::cout << name << '=' << age << ' ';
    Account account("민수");
    account.deposit(100);
    int* p = &nums[0];                         // 포인터는 주소를 담고, null일 수 있다
    *p = 10;
    std::cout << nums[0] << ' ' << account.balance() << '\n';
}
```

## 없는 값과 에러

```cpp run
#include <iostream>
#include <memory>
#include <optional>
#include <stdexcept>
#include <string>

std::optional<int> parse(const std::string& s) {  // 값이 없을 수 있다
    try {
        return std::stoi(s);
    } catch (const std::invalid_argument&) {       // const 참조로 받는다
        return std::nullopt;
    }
}

int main() {
    std::cout << parse("abc").value_or(-1) << '\n';
    int* p = nullptr;                              // NULL 대신 nullptr
    if (!p) std::cout << "비어 있음\n";
    auto n = std::make_unique<int>(7);             // delete를 쓰지 않는다
    std::cout << *n << '\n';
    try {
        throw std::runtime_error("양수만");
    } catch (const std::exception& e) {
        std::cout << e.what() << '\n';
    }
}
```

## 타입 변환과 익명 함수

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
