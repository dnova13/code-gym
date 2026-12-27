// 실제 일에서는 kotlinx.serialization 같은 라이브러리를 쓴다
fun quote(s: String): String =
    "\"" + s.replace("\\", "\\\\").replace("\"", "\\\"").replace("\n", "\\n") + "\""

fun toJson(value: Any?): String = when (value) {
    null, is Boolean, is Number -> value.toString()
    is String -> quote(value)
    is List<*> -> value.joinToString(",", "[", "]") { toJson(it) }
    is Map<*, *> -> value.entries.joinToString(",", "{", "}") { (k, v) -> "${quote(k.toString())}:${toJson(v)}" }
    else -> error("바꿀 수 없는 값: $value")
}

fun main() {
    println(toJson(mapOf("name" to "kim", "age" to 20, "tags" to listOf("a", "b"), "memo" to null)))
    println(toJson("그가 \"안녕\"이라고"))
}
