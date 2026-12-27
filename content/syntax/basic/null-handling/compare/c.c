#include <stdio.h>
#include <string.h>

typedef struct {
    const char *name;
    const char *city; // 없으면 NULL
} User;

// 없으면 NULL을 돌려준다
const User *find(const User *users, int count, const char *name) {
    for (int i = 0; i < count; i++) {
        if (strcmp(users[i].name, name) == 0) return &users[i];
    }
    return NULL;
}

int main(void) {
    User users[] = {{"kim", "서울"}, {"lee", NULL}};
    const char *names[] = {"kim", "lee", "park"};
    for (int i = 0; i < 3; i++) {
        const User *u = find(users, 2, names[i]);
        if (u == NULL) { // 쓰기 전에 확인한다
            printf("%s 없음\n", names[i]);
            continue;
        }
        printf("%s %s\n", u->name, u->city ? u->city : "모름");
    }
    return 0;
}
