import java.time.*;
import java.time.format.DateTimeFormatter;
import java.time.temporal.ChronoUnit;

public class Main {
    public static void main(String[] args) {
        LocalDate day = LocalDate.of(2026, 1, 30);
        System.out.println(day.plusDays(3));   // day는 그대로고 새 날짜가 나온다
        System.out.println(day.plusMonths(1)); // 2월에 맞춰 28일이 된다
        System.out.println(day.getDayOfWeek());

        System.out.println(day.format(DateTimeFormatter.ofPattern("yyyy/MM/dd")));
        System.out.println(LocalDate.parse("2026-03-01").isAfter(day));
        System.out.println(ChronoUnit.DAYS.between(day, LocalDate.of(2026, 3, 1)));

        LocalDateTime start = LocalDateTime.of(2026, 1, 30, 9, 0);
        System.out.println(Duration.between(start, start.plusMinutes(90)).toMinutes());
    }
}
