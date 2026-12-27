import kotlin.properties.Delegates

interface Greeter {
    fun hello(): String
    fun bye(): String
}

class Basic : Greeter {
    override fun hello() = "안녕"
    override fun bye() = "잘 가"
}

// hello만 바꾸고 나머지는 base에게 맡긴다
class Polite(base: Greeter) : Greeter by base {
    override fun hello() = "안녕하세요"
}

class Settings {
    val size: Int by lazy {
        println("계산 중")
        42
    }
    var theme: String by Delegates.observable("light") { _, old, new ->
        println("$old -> $new")
    }
}

fun main() {
    val greeter = Polite(Basic())
    println(greeter.hello() + ", " + greeter.bye())

    val settings = Settings()
    println(settings.size)
    println(settings.size)   // 두 번째는 계산하지 않는다
    settings.theme = "dark"
}
