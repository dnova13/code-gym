#include <iostream>
#include <stdexcept>
#include <string>

class NotEnough : public std::runtime_error {
public:
    explicit NotEnough(int amount)
        : std::runtime_error("잔액이 " + std::to_string(amount) + " 부족합니다"), amount(amount) {}
    int amount;
};

int withdraw(int balance, int amount) {
    if (amount <= 0) throw std::invalid_argument("금액은 0보다 커야 합니다");
    if (amount > balance) throw NotEnough(amount - balance);
    return balance - amount;
}

struct Guard { // 사라질 때 자동으로 정리한다. finally 대신 쓰는 방법
    ~Guard() { std::cout << "-\n"; }
};

int main() {
    for (int amount : {30, 200, -1}) {
        try {
            Guard guard;
            std::cout << withdraw(100, amount) << "\n";
        } catch (const NotEnough& e) { // 참조로 받는다
            std::cout << e.what() << " " << e.amount << "\n";
        } catch (const std::exception& e) {
            std::cout << "잘못된 값: " << e.what() << "\n";
        }
    }
}
