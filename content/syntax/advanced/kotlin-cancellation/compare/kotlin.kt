import kotlinx.coroutines.*

fun main() = runBlocking {
    val job = launch {
        try {
            repeat(100) {
                println("일 $it")
                delay(20)
            }
        } finally {
            withContext(NonCancellable) { // 취소된 뒤에도 기다릴 수 있다
                delay(5)
                println("정리")
            }
        }
    }
    delay(30)
    job.cancelAndJoin()

    println(withTimeoutOrNull(10) { delay(1000); "완료" } ?: "시간 초과")

    try {
        coroutineScope { // 하나가 실패하면 모두 취소된다
            launch { try { delay(1000) } finally { println("B 취소됨") } }
            launch { delay(5); error("A 실패") }
        }
    } catch (e: IllegalStateException) {
        println(e.message)
    }

    supervisorScope { // 서로 영향을 주지 않는다
        val a = async { error("실패") }
        val b = async { "성공" }
        println("${runCatching { a.await() }.isFailure} ${b.await()}")
    }
}
