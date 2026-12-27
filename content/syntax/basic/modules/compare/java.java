import static java.lang.Math.sqrt; // static 메서드를 이름만으로 쓴다

import java.time.LocalDate;
import java.util.*; // java.util의 클래스 모두. 하위 패키지는 빠진다

public class Main {
    public static void main(String[] args) {
        System.out.println(sqrt(16));
        System.out.println(LocalDate.of(2026, 1, 30));
        System.out.println(new ArrayList<>(List.of(1, 2)));

        // 이름이 겹치면 전체 이름을 쓴다
        java.sql.Date date = java.sql.Date.valueOf("2026-01-30");
        System.out.println(date);
    }
}
