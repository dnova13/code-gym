fun main() {
    val score = 85
    val grade = if (score >= 90) "A" else if (score >= 80) "B" else "C"
    println(grade)

    val day = "토"
    val kind = when (day) {       // 값을 바로 돌려준다
        "토", "일" -> "주말"
        else -> "평일"
    }
    println(kind)

    println(when {                // 비교할 값 없이 조건만 나열
        score < 0 || score > 100 -> "잘못된 점수"
        score in 80..100 -> "통과"
        else -> "재시험"
    })
}
