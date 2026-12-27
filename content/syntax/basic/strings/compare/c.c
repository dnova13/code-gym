#include <ctype.h>
#include <stdio.h>
#include <string.h>

int main(void) {
    char list[] = "apple,banana,kiwi"; // strtok이 고쳐 쓰므로 배열이어야 한다
    for (char *part = strtok(list, ","); part != NULL; part = strtok(NULL, ",")) {
        printf("%s %zu\n", part, strlen(part));
    }

    const char *name = "kim";
    char message[32];
    snprintf(message, sizeof message, "%s: %.2f", name, 3.14159);
    printf("%s\n", message);

    printf("%d\n", strcmp(name, "kim") == 0);       // 내용 비교
    printf("%s\n", strstr("banana", "nan"));         // 찾은 위치부터
    printf("%c\n", toupper((unsigned char)name[0])); // 글자 하나만
    return 0;
}
