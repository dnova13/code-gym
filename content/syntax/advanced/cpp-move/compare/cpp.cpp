#include <iostream>
#include <string>
#include <utility>
#include <vector>

class Buffer {
public:
    explicit Buffer(std::size_t n) : size_(n), data_(new int[n]{}) {}
    ~Buffer() { delete[] data_; }

    Buffer(const Buffer& o) : size_(o.size_), data_(new int[o.size_]) { // 전부 베낀다
        std::copy(o.data_, o.data_ + size_, data_);
        std::cout << "복사\n";
    }
    Buffer(Buffer&& o) noexcept // 주소만 가져온다
        : size_(std::exchange(o.size_, 0)), data_(std::exchange(o.data_, nullptr)) {
        std::cout << "이동\n";
    }
    Buffer& operator=(Buffer o) noexcept { // 값으로 받아 바꿔치기
        std::swap(size_, o.size_);
        std::swap(data_, o.data_);
        return *this;
    }

    std::size_t size() const { return size_; }

private:
    std::size_t size_;
    int* data_;
};

int main() {
    Buffer a(3);
    Buffer b = a;
    Buffer c = std::move(a); // 이제 a는 쓰지 않는다
    std::cout << b.size() << " " << c.size() << "\n";

    std::string name = "아주 긴 이름을 가진 사용자입니다";
    std::vector<std::string> names;
    names.push_back(std::move(name)); // 글자를 베끼지 않는다
    std::cout << names[0] << "\n";
}
