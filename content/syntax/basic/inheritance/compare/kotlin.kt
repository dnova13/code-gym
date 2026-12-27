interface Shape { // 약속
    val name: String
    fun area(): Double
    fun show() = "$name ${"%.1f".format(area())}" // 기본 구현도 넣을 수 있다
}

class Circle(private val r: Double) : Shape {
    override val name = "원"
    override fun area() = Math.PI * r * r
}

open class Rect(private val w: Double, private val h: Double) : Shape { // open이라야 상속할 수 있다
    override val name = "사각형"
    override fun area() = w * h
}

class Square(side: Double) : Rect(side, side) {
    override val name = "정사각형"
}

fun main() {
    val shapes: List<Shape> = listOf(Circle(1.0), Rect(2.0, 3.0), Square(2.0))
    for (s in shapes) println(s.show())
    println(shapes[2] is Rect)
}
