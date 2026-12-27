#include <stdio.h>
#include <stdlib.h>

int coins(int amount, int units, const int *unit, int *out) {
    int count = 0;
    for (int i = 0; i < units; i++) { // 큰 것부터
        for (; amount >= unit[i]; amount -= unit[i]) out[count++] = unit[i];
    }
    return count;
}

int main(void) {
    int amount = 780;
    int units = 4;
    int unit[] = {500, 100, 50, 10};
    int *out = calloc(amount + 1, sizeof *out);
    int count = coins(amount, units, unit, out);
    for (int i = 0; i < count; i++) printf("%d ", out[i]);
    printf("\n");
    free(out);
    return 0;
}
