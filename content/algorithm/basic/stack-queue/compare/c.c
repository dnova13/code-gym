#include <stdio.h>

int last_person(int n, int k) {
    int line[64]; // 둥근 배열: 끝에 닿으면 앞으로 돌아온다
    int head = 0, count = n;
    for (int i = 0; i < n; i++) line[i] = i + 1;
    while (count > 1) { // k번째마다 나간다
        for (int i = 1; i < k; i++) {
            line[(head + count) % 64] = line[head]; // 맨 뒤로 보낸다
            head = (head + 1) % 64;
        }
        head = (head + 1) % 64;
        count--;
    }
    return line[head];
}

int main(void) {
    int n = 7;
    int k = 3;
    printf("%d\n", last_person(n, k));
    return 0;
}
