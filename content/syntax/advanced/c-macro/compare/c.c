#include <stdio.h>

#define COUNT(a) (sizeof(a) / sizeof((a)[0]))   // 함수로는 할 수 없다
#define MAX(a, b) ((a) > (b) ? (a) : (b))       // 인자마다, 전체에 괄호
#define SHOW(x) printf("%s = %d\n", #x, (x))    // 적은 글자 그대로
#define SWAP(type, a, b) \
    do {                 \
        type temp = (a); \
        (a) = (b);       \
        (b) = temp;      \
    } while (0)

#define COLORS(X) X(RED) X(GREEN) X(BLUE)       // 목록 하나로 enum과 이름을 함께 만든다
enum Color {
#define X(name) name,
    COLORS(X)
#undef X
};
static const char *const color_names[] = {
#define X(name) #name,
    COLORS(X)
#undef X
};

static inline int square(int x) { return x * x; } // 할 수 있으면 함수가 낫다

int main(void) {
    int nums[] = {3, 9, 4};
    printf("%zu\n", COUNT(nums));
    SHOW(MAX(nums[0] + 1, nums[2]));

    int a = 1, b = 2;
    if (a < b) SWAP(int, a, b);
    else printf("그대로\n");
    printf("%d %d\n", a, b);

    printf("%s %s\n", color_names[GREEN], color_names[BLUE]);
    printf("%d\n", square(1 + 2));
#ifdef __linux__
    printf("리눅스\n");
#endif
    return 0;
}
