#include <stdio.h>

// 함수 포인터로 '같은 이름으로 부르기'를 흉내 낸다
typedef struct Shape {
    const char *name;
    double (*area)(const struct Shape *self);
} Shape;

typedef struct {
    Shape base; // 첫 칸에 두어야 Shape*로 바꿀 수 있다
    double w, h;
} Rect;

typedef struct {
    Shape base;
    double r;
} Circle;

double rect_area(const Shape *self) {
    const Rect *rect = (const Rect *)self;
    return rect->w * rect->h;
}

double circle_area(const Shape *self) {
    const Circle *circle = (const Circle *)self;
    return 3.14 * circle->r * circle->r;
}

int main(void) {
    Rect r = {{"사각형", rect_area}, 2, 3};
    Circle c = {{"원", circle_area}, 1};
    const Shape *shapes[] = {&r.base, &c.base};
    for (int i = 0; i < 2; i++) {
        printf("%s %.2f\n", shapes[i]->name, shapes[i]->area(shapes[i]));
    }
    return 0;
}
