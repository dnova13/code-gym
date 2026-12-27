#include <stdio.h>

typedef enum { LOW = 1, HIGH = 10 } Level;

typedef enum { CIRCLE, RECT } Kind;

typedef struct {
    Kind kind; // 어떤 칸을 쓰는지 알려주는 값
    union {    // 같은 자리를 함께 쓴다
        struct { int r; } circle;
        struct { int w, h; } rect;
    };
} Shape;

int area(const Shape *s) {
    switch (s->kind) { // default가 없으면 빠뜨렸을 때 -Wall이 경고한다
        case CIRCLE: return 3 * s->circle.r * s->circle.r;
        case RECT: return s->rect.w * s->rect.h;
    }
    return -1;
}

int main(void) {
    Shape a = {.kind = CIRCLE, .circle = {2}};
    Shape b = {.kind = RECT, .rect = {3, 4}};
    printf("%d %d %d\n", HIGH, area(&a), area(&b));
    return 0;
}
