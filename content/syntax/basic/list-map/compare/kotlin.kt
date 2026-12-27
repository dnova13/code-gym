fun main() {
    val nums = mutableListOf(3, 1)
    nums.add(2)
    nums.sort()
    println("$nums ${nums[0]} ${nums.last()} ${nums.size} ${2 in nums}")

    val ages = mutableMapOf("kim" to 20)
    ages["lee"] = 30
    println("${ages["kim"]} ${ages["park"]} ${ages.getOrDefault("park", 0)}")

    for ((name, age) in ages) println("$name $age")

    val count = mutableMapOf<Char, Int>()
    for (ch in "hello") count[ch] = (count[ch] ?: 0) + 1 // 개수 세기
    println(count)
}
