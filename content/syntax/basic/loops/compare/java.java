import java.util.*;

public class Main {
    public static void main(String[] args) {
        for (int i = 0; i < 3; i++) System.out.print(i + " ");
        for (int i = 3; i >= 1; i--) System.out.print(i + " ");
        System.out.println();

        List<String> names = List.of("kim", "lee");
        for (String name : names) System.out.println(name);

        Map<String, Integer> ages = new TreeMap<>(Map.of("kim", 20, "lee", 30));
        for (var e : ages.entrySet()) System.out.println(e.getKey() + "=" + e.getValue());

        int n = 10;
        while (n > 1) n /= 2;
        System.out.println(n);

        outer:
        for (int a = 1; a < 10; a++) {
            for (int b = 1; b < 10; b++) {
                if (a * b == 42) {
                    System.out.println(a + " x " + b);
                    break outer; // 바깥 반복까지 끝낸다
                }
            }
        }
    }
}
