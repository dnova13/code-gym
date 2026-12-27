#include <stdio.h>
#include <time.h>

int main(void) {
    struct tm day = {.tm_year = 2026 - 1900, .tm_mon = 0, .tm_mday = 30}; // 0이 1월이다
    time_t start = mktime(&day);

    day.tm_mday += 3; // 33일이 되어도
    mktime(&day);     // 여기서 2월 2일로 맞춰 준다
    char text[40];
    strftime(text, sizeof text, "%Y-%m-%d %A", &day);
    printf("%s\n", text);

    int y, m, d;
    if (sscanf("2026-03-01", "%d-%d-%d", &y, &m, &d) != 3) return 1;
    struct tm end = {.tm_year = y - 1900, .tm_mon = m - 1, .tm_mday = d};
    printf("%.0f\n", difftime(mktime(&end), start) / (24 * 60 * 60)); // 뺀 값은 초다
    return 0;
}
