#include <regex.h> // 리눅스와 맥에는 있고, 윈도우에는 없다
#include <stdio.h>

int main(void) {
    const char *text = "apple 3, pear 12";
    regex_t number;
    if (regcomp(&number, "([a-z]+) ([0-9]+)", REG_EXTENDED) != 0) return 1; // \d가 없어 [0-9]로 적는다

    regmatch_t m[3]; // 0번은 전체, 1번부터 묶음
    for (const char *at = text; regexec(&number, at, 3, m, 0) == 0; at += m[0].rm_eo) {
        printf("%.*s=%.*s\n", (int)(m[1].rm_eo - m[1].rm_so), at + m[1].rm_so,
               (int)(m[2].rm_eo - m[2].rm_so), at + m[2].rm_so);
    }
    regfree(&number);
    return 0;
}
