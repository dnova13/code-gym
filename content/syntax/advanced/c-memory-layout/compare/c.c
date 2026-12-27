#include <stddef.h>
#include <stdint.h>
#include <stdio.h>
#include <string.h>

struct Loose { char a; double b; char c; };  // 빈칸이 많다
struct Tight { double b; char a; char c; };  // 큰 것부터 적었다

typedef struct {
    enum { INT, TEXT } kind; // 지금 무엇이 들었는지
    union { int number; const char *text; } as; // 같은 자리를 함께 쓴다
} Value;

static void print(Value v) {
    if (v.kind == INT) printf("숫자 %d\n", v.as.number);
    else printf("글자 %s\n", v.as.text);
}

static uint32_t read_big_endian(const uint8_t *p) { // 바이트 순서를 직접 정한다
    return (uint32_t)p[0] << 24 | (uint32_t)p[1] << 16 | (uint32_t)p[2] << 8 | p[3];
}

int main(void) {
    printf("%zu %zu\n", sizeof(struct Loose), sizeof(struct Tight));
    printf("%zu %zu\n", offsetof(struct Loose, b), offsetof(struct Loose, c));

    print((Value){INT, {.number = 3}});
    print((Value){TEXT, {.text = "안녕"}});

    uint32_t n = 0x01020304;
    uint8_t bytes[4];
    memcpy(bytes, &n, sizeof n); // 메모리에 놓인 그대로 본다
    printf("%02x %02x %02x %02x\n", bytes[0], bytes[1], bytes[2], bytes[3]);
    printf("%u\n", read_big_endian((const uint8_t[]){0, 0, 1, 2}));
    return 0;
}
