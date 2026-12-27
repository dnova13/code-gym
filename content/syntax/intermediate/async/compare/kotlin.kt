import kotlinx.coroutines.*

suspend fun load(id: Int): Int {
    delay(100)          // 스레드를 막지 않고 기다린다
    return id * 10
}

fun main() = runBlocking {
    val a = async { load(1) }   // 동시에 시작
    val b = async { load(2) }
    println(a.await() + b.await())

    println(listOf(1, 2, 3).map { async { load(it) } }.awaitAll())
}
