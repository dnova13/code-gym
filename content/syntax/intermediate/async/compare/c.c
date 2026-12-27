#include <pthread.h>
#include <stdio.h>

typedef struct {
    int id;
    int result;
} Job;

void *load(void *arg) {
    Job *job = arg;
    job->result = job->id * 10;
    return NULL;
}

int main(void) {
    pthread_t threads[2];
    Job jobs[2] = {{.id = 1}, {.id = 2}};

    for (int i = 0; i < 2; i++) pthread_create(&threads[i], NULL, load, &jobs[i]);
    for (int i = 0; i < 2; i++) pthread_join(threads[i], NULL);  // 끝날 때까지 기다린다

    printf("%d\n", jobs[0].result + jobs[1].result);
    return 0;
}
