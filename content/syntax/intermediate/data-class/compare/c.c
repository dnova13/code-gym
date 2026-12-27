#include <stdbool.h>
#include <stdio.h>
#include <string.h>

typedef struct {
    char name[20];
    int age;
} User;

bool user_equal(const User *a, const User *b) { // 칸마다 직접 비교한다
    return a->age == b->age && strcmp(a->name, b->name) == 0;
}

int main(void) {
    User a = {.name = "kim", .age = 20};
    User b = a; // 배열까지 통째로 복사된다
    printf("%d\n", user_equal(&a, &b));
    b.age = 21;
    printf("%d %d %d\n", a.age, b.age, user_equal(&a, &b));
    return 0;
}
