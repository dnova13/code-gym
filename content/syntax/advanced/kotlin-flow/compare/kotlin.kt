import kotlinx.coroutines.*
import kotlinx.coroutines.flow.*

fun numbers(): Flow<Int> = flow {
    println("시작") // collect할 때마다 실행된다
    for (i in 1..3) {
        delay(10)
        emit(i)
    }
}

fun main() = runBlocking {
    numbers().map { it * 10 }.collect { println(it) }

    flow { emit(1); error("끊김") }
        .catch { emit(-1) } // 위쪽의 예외를 처리한다
        .onCompletion { println("끝") }
        .collect { println(it) }

    val state = MutableStateFlow(0) // 지금 값이 항상 있다
    val job = launch { state.collect { println("상태 $it") } }
    yield()
    state.value = 1
    yield()
    state.value = 1 // 같은 값은 알리지 않는다
    yield()
    job.cancel()

    println(combine(flowOf("a", "b"), flowOf(1, 2)) { s, n -> "$s$n" }.last())
}
