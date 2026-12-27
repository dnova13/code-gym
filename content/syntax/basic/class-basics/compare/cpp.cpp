#include <iostream>
#include <stdexcept>
#include <string>
#include <utility>

class Account {
public:
    // 콜론 뒤에서 멤버를 바로 초기화한다
    Account(std::string owner, int balance = 0) : owner_(std::move(owner)), balance_(balance) {}

    void deposit(int amount) {
        if (amount <= 0) throw std::invalid_argument("금액은 0보다 커야 합니다");
        balance_ += amount;
    }

    int balance() const { return balance_; } // const: 객체를 바꾸지 않는다

    friend std::ostream& operator<<(std::ostream& out, const Account& a) {
        return out << a.owner_ << ": " << a.balance_;
    }

private:
    std::string owner_;
    int balance_;
}; // 세미콜론이 필요하다

int main() {
    Account a("kim", 100);
    a.deposit(50);
    std::cout << a << " " << a.balance() << "\n";
}
