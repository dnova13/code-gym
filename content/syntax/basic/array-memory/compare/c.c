#include <stdio.h>
#include <string.h>

int main(void) {
    int nums[4] = {10, 20, 30, 40};
    printf("%zu칸 %zu바이트\n", sizeof nums / sizeof nums[0], sizeof nums);
    printf("간격 %td바이트\n", (char *)&nums[1] - (char *)&nums[0]);
    printf("%d %d\n", nums[2], *(nums + 2)); // 같은 뜻

    char word[] = "hi";                // 3칸: h, i, \0
    printf("%zu %zu\n", strlen(word), sizeof word);
    word[0] = 'H';                     // 내 배열이라 바꿀 수 있다
    printf("%s\n", word);

    const char *text = "읽기 전용";    // 주소만 담는다
    printf("%s\n", text);

    int m[2][3] = {{1, 2, 3}, {4, 5, 6}};
    const int *flat = &m[0][0];
    for (int i = 0; i < 6; i++) printf("%d ", flat[i]); // 한 줄로 이어져 있다
    printf("\n");
    return 0;
}
