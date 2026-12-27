#include <stdio.h>
#include <stdlib.h>

/* 기다리는 과목 목록: first[과목]에서 시작해 following을 따라간다 */
static int first[20000], following[50000], left[20000], queue[20000];

int min_semesters(int n, int m, int rules[][2]) {
    // <solve> return -1;
    for (int i = 0; i < n; i++) first[i] = -1;
    for (int i = 0; i < m; i++) {
        int a = rules[i][0], b = rules[i][1];
        following[i] = first[a]; // b는 rules[i][1]에 그대로 있다
        first[a] = i;
        left[⟦b⟧]++; // 앞에 남은 과목 수
    }
    int head = 0, tail = 0, count = 0;
    for (int i = 0; i < n; i++) if (⟦left[i] == 0⟧) queue[tail++] = i;
    while (head < tail) {
        count++;
        for (int end = ⟦tail⟧; head < end; head++) { // 여기까지가 이번 학기
            for (int e = first[queue[head]]; e != -1; e = following[e]) {
                int b = rules[e][1];
                if (⟦--left[b] == 0⟧) queue[⟦tail++⟧] = b;
            }
        }
    }
    return ⟦tail == n⟧ ? count : -1;
    // <end>
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    int m;
    if (scanf("%d", &m) != 1) return 1;
    int (*rules)[2] = calloc(m + 1, sizeof *rules);
    for (int i = 0; i < m; i++) {
        for (int j = 0; j < 2; j++) {
            if (scanf("%d", &rules[i][j]) != 1) return 1;
        }
    }
    printf("%d\n", min_semesters(n, m, rules));
    free(rules);
    return 0;
}
