import java.util.*;

public class Main {
    enum Level {
        LOW(1), HIGH(10);
        final int score;
        Level(int score) { this.score = score; }
    }

    sealed interface Shape permits Circle, Rect, Empty {} // 종류를 정해 둔다
    record Circle(int r) implements Shape {}
    record Rect(int w, int h) implements Shape {}
    record Empty() implements Shape {}

    static int area(Shape s) {
        return switch (s) { // default가 없어도 된다. 빠뜨리면 컴파일 에러
            case Circle c -> 3 * c.r() * c.r();
            case Rect(int w, int h) when w == h -> w * w; // 조건 붙이기
            case Rect(int w, int h) -> w * h;             // 분해하기
            case Empty e -> 0;
        };
    }

    public static void main(String[] args) {
        System.out.println(Level.valueOf("LOW") + " " + Level.HIGH.score + " " + Arrays.toString(Level.values()));
        for (Shape s : List.of(new Circle(2), new Rect(3, 4), new Empty())) System.out.print(area(s) + " ");
        System.out.println();
    }
}
