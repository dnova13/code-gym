fun main() {
    val nums = listOf(1, 3, 5, 7)
    println(nums.binarySearch(5))     // 위치
    val i = nums.binarySearch(4)      // 없으면 음수
    println(-(i + 1))                 // 들어갈 위치
}
