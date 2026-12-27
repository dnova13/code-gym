#include <stdio.h>

int find(int *parent, int x) { // 묶음의 대표
    while (parent[x] != x) {
        parent[x] = parent[parent[x]]; // 한 칸 건너뛰어 붙인다
        x = parent[x];
    }
    return x;
}

int group_count(int n, int m, int pairs[][2]) {
    int parent[16], groups = n;
    for (int i = 0; i < n; i++) parent[i] = i; // 처음에는 모두 자기가 대표
    for (int i = 0; i < m; i++) {
        int a = find(parent, pairs[i][0]), b = find(parent, pairs[i][1]);
        if (a == b) continue; // 이미 같은 묶음
        parent[a] = b; // 대표끼리 잇는다
        groups--;
    }
    return groups;
}

int main(void) {
    int n = 6;
    int m = 4;
    int pairs[][2] = {{0, 1}, {2, 3}, {1, 3}, {0, 2}};
    printf("%d\n", group_count(n, m, pairs));
    return 0;
}
