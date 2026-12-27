#include <stdio.h>
#include <string.h>

// 맵이 없어서, 적은 개수면 구조체 배열에서 직접 찾는다
typedef struct {
    const char *name;
    int age;
} Person;

int find_age(const Person *people, int count, const char *name) {
    for (int i = 0; i < count; i++) {
        if (strcmp(people[i].name, name) == 0) return people[i].age;
    }
    return -1;
}

int main(void) {
    int nums[10] = {3, 1}; // 넉넉히 잡고 개수는 따로 센다
    int count = 2;
    nums[count++] = 2;
    for (int i = 0; i < count; i++) printf("%d ", nums[i]);
    printf("\n");

    Person people[] = {{"kim", 20}, {"lee", 30}};
    printf("%d %d\n", find_age(people, 2, "lee"), find_age(people, 2, "park"));

    int letters[26] = {0}; // 키가 작은 정수나 글자면 배열이 곧 맵이다
    for (const char *p = "hello"; *p; p++) letters[*p - 'a']++;
    printf("%d\n", letters['l' - 'a']);
    return 0;
}
