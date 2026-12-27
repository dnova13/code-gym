@DslMarker
annotation class HtmlDsl

@HtmlDsl
class Tag(private val name: String) {
    private val children = mutableListOf<String>()

    operator fun String.unaryPlus() { children += this } // +"글"

    fun tag(name: String, block: Tag.() -> Unit) {
        children += Tag(name).apply(block).toString() // 만들어서 부모에 넣는다
    }

    override fun toString() = "<$name>${children.joinToString("")}</$name>"
}

fun Tag.ul(block: Tag.() -> Unit) = tag("ul", block)
fun Tag.li(text: String) = tag("li") { +text }
fun html(block: Tag.() -> Unit) = Tag("html").apply(block)

fun main() {
    val page = html {
        tag("h1") { +"메뉴" }
        ul {
            for (name in listOf("커피", "차")) li(name) // 반복문도 그대로 쓴다
        }
    }
    println(page)
}
