#include <stdio.h>

void swap(int *a, int *b) { // 주소를 받아 밖의 변수를 바꾼다
    int tmp = *a;
    *a = *b;
    *b = tmp;
}

typedef struct { int x, y; } Point;

void move(Point *p, int dx) { p->x += dx; } // (*p).x와 같다

int main(void) {
    int n = 10;
    int *p = &n;   // n의 주소
    *p = 20;       // n이 바뀐다
    printf("%d %d %d\n", n, *p, p == &n);

    int a = 1, b = 2;
    swap(&a, &b);
    printf("%d %d\n", a, b);

    Point pt = {1, 1};
    move(&pt, 4);
    printf("%d\n", pt.x);

    int nums[] = {10, 20, 30};
    int *q = nums;            // 배열 이름은 첫 칸의 주소
    printf("%d %d\n", *(q + 1), q[2]);

    int **pp = &p;            // 포인터의 주소
    **pp = 99;
    printf("%d\n", n);
    return 0;
}
