#include <iostream>
#include <string>
#include <vector>

class Account { // class는 기본이 private, struct는 public
public:
    explicit Account(std::string owner) : owner_(std::move(owner)) {}

    int balance() const { return balance_; }                          // 읽기만 열어 준다
    const std::vector<std::string>& history() const { return log_; } // const 참조

    void deposit(int amount) {
        balance_ += amount;
        record("입금 " + std::to_string(amount));
    }

    friend void audit(const Account& a); // 이 함수에만 안쪽을 보여준다

private:
    void record(std::string text) { log_.push_back(std::move(text)); }
    std::string owner_;
    int balance_ = 0;
    std::vector<std::string> log_;
};

void audit(const Account& a) { std::cout << a.owner_ << " " << a.balance_ << "\n"; }

int main() {
    Account a("kim");
    a.deposit(100);
    std::cout << a.balance() << " " << a.history()[0] << "\n";
    audit(a);
}
