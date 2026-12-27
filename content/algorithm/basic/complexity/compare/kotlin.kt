fun isPrime(x: Int): Boolean {
    if (x < 2) return false
    var d = 2
    while (d.toLong() * d <= x) { // √x까지만 보면 된다
        if (x % d == 0) return false
        d++
    }
    return true
}

fun main() {
    println(if (isPrime(97)) "yes" else "no")
    println(if (isPrime(91)) "yes" else "no")
}
