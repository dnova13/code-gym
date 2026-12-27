#include <assert.h>
#include <stdio.h>

char grade(int score) {
    if (score < 0 || score > 100) return '?';
    return score >= 90 ? 'A' : score >= 80 ? 'B' : 'C';
}

int main(void) {
    assert(grade(100) == 'A'); // 거짓이면 줄 번호를 알려 주고 멈춘다

    // 표로 적기: 하나가 틀려도 끝까지 본다. 경계인 89와 90을 꼭 넣는다
    struct { int score; char want; } cases[] = {{90, 'A'}, {89, 'B'}, {80, 'B'}, {0, 'C'}, {101, '?'}};
    int failed = 0;
    for (size_t i = 0; i < sizeof cases / sizeof cases[0]; i++) {
        char got = grade(cases[i].score);
        if (got == cases[i].want) continue;
        printf("실패 %d점: %c 이어야 하는데 %c\n", cases[i].score, cases[i].want, got);
        failed++;
    }
    printf("실패 %d개\n", failed);
    return failed > 0;
}
