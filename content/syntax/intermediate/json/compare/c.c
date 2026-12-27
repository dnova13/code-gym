#include <stdio.h>
#include <string.h>

/* 실제 일에서는 cJSON 같은 라이브러리를 쓴다 */
void print_quoted(const char *s) {
    putchar('"');
    for (; *s != '\0'; s++) {
        if (*s == '"' || *s == '\\') printf("\\%c", *s);
        else if (*s == '\n') printf("\\n");
        else putchar(*s);
    }
    putchar('"');
}

int main(void) {
    const char *tags[] = {"a", "b"};
    printf("{\"name\":");
    print_quoted("kim \"K\"");
    printf(",\"age\":%d,\"tags\":[", 20);
    for (int i = 0; i < 2; i++) {
        if (i > 0) putchar(','); // 쉼표는 사이에만
        print_quoted(tags[i]);
    }
    printf("]}\n");

    int age;
    const char *at = strstr("{\"name\":\"lee\",\"age\":31}", "\"age\":"); // 간단한 모양만 이렇게 꺼낸다
    if (at != NULL && sscanf(at, "\"age\":%d", &age) == 1) printf("%d\n", age);
    return 0;
}
