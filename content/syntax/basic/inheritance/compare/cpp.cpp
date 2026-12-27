#include <iostream>
#include <memory>
#include <string>
#include <vector>

class Shape {
public:
    virtual ~Shape() = default;       // 부모 포인터로 지워도 안전하게
    virtual double area() const = 0;  // = 0: 자식이 꼭 만들어야 한다
    virtual std::string name() const { return "도형"; }
};

class Rect : public Shape {
public:
    Rect(double w, double h) : w_(w), h_(h) {}
    double area() const override { return w_ * h_; }
    std::string name() const override { return "사각형"; }

private:
    double w_, h_;
};

class Square : public Rect {
public:
    explicit Square(double side) : Rect(side, side) {}
    std::string name() const override { return "정" + Rect::name(); }
};

int main() {
    std::vector<std::unique_ptr<Shape>> shapes; // 포인터로 담아야 잘리지 않는다
    shapes.push_back(std::make_unique<Rect>(2, 3));
    shapes.push_back(std::make_unique<Square>(2));
    for (const auto& s : shapes) std::cout << s->name() << " " << s->area() << "\n";
}
