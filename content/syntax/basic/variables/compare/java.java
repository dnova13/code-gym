import java.util.*;

public class Main {
    static final int MAX_RETRY = 3; // 상수

    public static void main(String[] args) {
        final String name = "kim"; // 다시 대입할 수 없다
        int count = 0;             // 다시 대입할 수 있다
        count += 1;

        var price = 9.5;           // 타입 추론: double
        final List<String> names = new ArrayList<>();
        names.add("a");            // final이어도 내용은 바꿀 수 있다

        System.out.println(name + " " + count + " " + price + " " + names + " " + MAX_RETRY);
    }
}
