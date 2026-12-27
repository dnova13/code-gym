#include <stdio.h>
#include <stdlib.h>

int finish_time(int n, int m, const int *time, int rules[][2]) {
    // <solve> return -1;
    int *left = calloc(n + 1, sizeof *left); // 아직 안 끝난 앞일의 수
    int *start = calloc(n + 1, sizeof *start); // 시작할 수 있는 가장 이른 때
    int *head = calloc(n + 1, sizeof *head), *next = calloc(m + 1, sizeof *next); // 일마다 규칙을 잇는 목록. 0은 끝
    for (int i = 1; i <= m; i++) {
        int before = rules[i - 1][0], after = rules[i - 1][1];
        next[i] = head[before];
        head[before] = i;
        left[after]++;
    }
    int *queue = malloc((n + 1) * sizeof *queue), size = 0, answer = 0;
    for (int i = 1; i <= n; i++) {
        if (⟦left[i] == 0⟧) queue[size++] = i;
    }
    for (int at = 0; at < size; at++) {
        int now = queue[at], end = ⟦start[now] + time[now - 1]⟧;
        if (end > answer) answer = end;
        for (int i = head[now]; i != 0; i = next[i]) {
            int after = rules[i - 1][1];
            if (⟦end > start[after]⟧) start[after] = end; // 가장 늦게 끝나는 앞일을 기다린다
            if (⟦--left[after] == 0⟧) queue[size++] = after;
        }
    }
    free(left);
    free(start);
    free(head);
    free(next);
    free(queue);
    return answer;
    // <end>
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    int m;
    if (scanf("%d", &m) != 1) return 1;
    int *time = calloc(n + 1, sizeof *time);
    for (int i = 0; i < n; i++) {
        if (scanf("%d", &time[i]) != 1) return 1;
    }
    int (*rules)[2] = calloc(m + 1, sizeof *rules);
    for (int i = 0; i < m; i++) {
        for (int j = 0; j < 2; j++) {
            if (scanf("%d", &rules[i][j]) != 1) return 1;
        }
    }
    printf("%d\n", finish_time(n, m, time, rules));
    free(time);
    free(rules);
    return 0;
}
