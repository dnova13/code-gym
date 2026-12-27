#include <math.h> // 표준 헤더는 <>
#include <stdio.h>
// #include "price.h" 처럼 내 헤더는 ""

/* ── price.h에 들어갈 내용: 선언만 ── */
#ifndef PRICE_H
#define PRICE_H
int with_tax(int won);
#endif

int main(void) {
    printf("%.0f\n", sqrt(16));
    printf("%d\n", with_tax(1000)); // 아래에 있어도 선언을 봤으므로 부를 수 있다
    return 0;
}

/* ── price.c에 들어갈 내용: 실제 코드 ── */
static const double RATE = 0.1; // static은 이 파일에서만 보인다

int with_tax(int won) { return (int)(won * (1 + RATE) + 0.5); }
