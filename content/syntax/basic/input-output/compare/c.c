#include <stdio.h>
#include <string.h>

int main(void) {
    printf("한 줄에 ");
    printf("이어서\n");
    printf("%5d|%05d|%.2f|%-5s|\n", 42, 42, 3.14159, "kim");

    char line[100];
    if (fgets(line, sizeof line, stdin) != NULL) { // 크기를 넘지 않게 한 줄 읽기
        line[strcspn(line, "\n")] = '\0';          // 끝의 줄바꿈 지우기
        printf("읽은 줄: %s\n", line);
    } else {
        printf("(입력 없음)\n");
    }

    int n;
    int count = 0;
    while (scanf("%d", &n) == 1) count++; // 읽은 개수를 돌려준다
    printf("%d\n", count);
    return 0;
}
