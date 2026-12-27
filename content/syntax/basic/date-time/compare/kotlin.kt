import java.time.Duration
import java.time.LocalDate
import java.time.LocalDateTime
import java.time.format.DateTimeFormatter
import java.time.temporal.ChronoUnit

fun main() {
    val day = LocalDate.of(2026, 1, 30)
    println(day.plusDays(3))              // day는 그대로고 새 날짜가 나온다
    println(day.plusMonths(1))            // 2월에 맞춰 28일이 된다
    println(day.dayOfWeek)

    println(day.format(DateTimeFormatter.ofPattern("yyyy/MM/dd")))
    println(LocalDate.parse("2026-03-01").isAfter(day))
    println(ChronoUnit.DAYS.between(day, LocalDate.of(2026, 3, 1)))

    val start = LocalDateTime.of(2026, 1, 30, 9, 0)
    println(Duration.between(start, start.plusMinutes(90)).toMinutes())
}
