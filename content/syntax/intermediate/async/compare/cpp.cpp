#include <chrono>
#include <future>
#include <iostream>
#include <thread>

int load(int id) {
    std::this_thread::sleep_for(std::chrono::milliseconds(100));
    return id * 10;
}

int main() {
    auto a = std::async(std::launch::async, load, 1);  // 동시에 시작
    auto b = std::async(std::launch::async, load, 2);
    std::cout << a.get() + b.get() << "\n";

    std::jthread worker([] { std::cout << "스레드 " << load(3) << "\n"; });
}   // jthread는 여기서 자동으로 기다린다
