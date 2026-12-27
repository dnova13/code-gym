import java.util.*;

public class Main {
    static String grade(int score) {
        if (score < 0 || score > 100) throw new IllegalArgumentException("점수는 0~100");
        return score >= 90 ? "A" : score >= 80 ? "B" : "C";
    }

    static void check(String name, Object expected, Object actual) {
        System.out.println(Objects.equals(expected, actual)
            ? "통과 " + name
            : "실패 " + name + ": " + expected + " 이어야 하는데 " + actual);
    }

    record Case(int score, String want) {}

    public static void main(String[] args) {
        // 표로 적기: 경계인 89와 90을 꼭 넣는다
        for (var c : List.of(new Case(100, "A"), new Case(90, "A"), new Case(89, "B"), new Case(0, "C"))) {
            check(c.score() + "점", c.want(), grade(c.score()));
        }
        try { // 예외가 나는지도 확인한다
            grade(101);
            check("101점은 예외", "예외", "예외 없음");
        } catch (IllegalArgumentException e) {
            check("101점은 예외", "점수는 0~100", e.getMessage());
        }
    }
}
