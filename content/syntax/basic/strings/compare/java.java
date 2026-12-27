import java.util.*;

public class Main {
    public static void main(String[] args) {
        String raw = "  apple,banana,kiwi  ";
        String[] parts = raw.strip().split(",");
        System.out.println(String.join(" / ", parts));

        String name = "kim";
        System.out.println(name.toUpperCase() + " " + name.length() + " " + name.substring(0, 2));
        System.out.println("%.2f".formatted(3.14159));

        System.out.println(raw.contains("an"));
        System.out.println("a-b-a".replace("a", "x"));
        System.out.println(new StringBuilder("abc").reverse());
        System.out.println(new String("kim").equals(name)); // 내용 비교는 equals
    }
}
