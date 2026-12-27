#include <stdio.h>

int main(void) {
    FILE *f = fopen("memo.txt", "w"); // w는 새로 쓰기, a는 이어 쓰기, r은 읽기
    if (f == NULL) return 1;
    fprintf(f, "우유\n빵\n");
    fclose(f); // 닫아야 디스크에 모두 적힌다

    f = fopen("memo.txt", "a");
    if (f == NULL) return 1;
    fputs("사과\n", f);
    fclose(f);

    f = fopen("memo.txt", "r");
    if (f == NULL) return 1;
    char line[100];
    while (fgets(line, sizeof line, f) != NULL) printf("- %s", line); // 줄바꿈이 함께 온다
    fclose(f);

    printf("%s\n", fopen("none.txt", "r") == NULL ? "없음" : "있음");
    remove("memo.txt");
    return 0;
}
