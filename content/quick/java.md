## 변수·문자열·흐름

```java run
public class Main {
    static String grade(int score) {
        return switch (score / 10) {              // 화살표 switch는 값을 돌려준다
            case 9, 10 -> "A";
            case 7, 8 -> "B";
            default -> "C";
        };
    }

    public static void main(String[] args) {
        final int fixed = 1;                      // 다시 넣을 수 없다
        var count = 0;                            // 타입을 알아서 정한다. 지역 변수만
        for (int i = 1; i <= 3; i++) count += i;
        for (String s : "a,b".split(",")) System.out.print(s + " ");
        System.out.println(count + " " + grade(85));
        String a = "hi", b = new String("hi");
        System.out.println((a == b) + " " + a.equals(b));   // 문자열 비교는 equals
        System.out.println(String.join("-", "x", "y") + String.format(" %.2f", 3.14159));
    }
}
```

## 리스트·맵·클래스

```java run
import java.util.*;

class Account {
    private final String owner;
    private int balance;

    Account(String owner) { this.owner = owner; }

    void deposit(int amount) { balance += amount; }

    @Override
    public String toString() { return owner + ": " + balance; }
}

public class Main {
    public static void main(String[] args) {
        List<Integer> nums = new ArrayList<>(List.of(3, 1));  // List.of만 쓰면 고칠 수 없다
        nums.add(2);
        Collections.sort(nums);
        Map<String, Integer> ages = new TreeMap<>(Map.of("kim", 20));
        ages.merge("lee", 1, Integer::sum);                   // 없으면 1, 있으면 더하기
        for (var e : ages.entrySet()) System.out.print(e.getKey() + "=" + e.getValue() + " ");
        var account = new Account("민수");
        account.deposit(100);
        System.out.println(nums + " " + account);
    }
}
```

## null과 에러

```java run
import java.util.Optional;

public class Main {
    static int parse(String s) {
        try {
            return Integer.parseInt(s);
        } catch (NumberFormatException e) {
            return -1;
        } finally {
            System.out.println("항상 실행");
        }
    }

    public static void main(String[] args) {
        String name = null;                                       // 무엇이든 null일 수 있다
        System.out.println(Optional.ofNullable(name).map(String::length).orElse(0));
        System.out.println(parse("abc"));
        try {
            throw new IllegalArgumentException("양수만");
        } catch (IllegalArgumentException e) {
            System.out.println(e.getMessage());
        }
    }
}
```

## 타입 변환과 익명 함수

```java run
import java.util.*;
import java.util.function.*;

public class Main {
    public static void main(String[] args) {
        // 타입 변환
        int n = Integer.parseInt("42");      // 실패하면 NumberFormatException
        String s = String.valueOf(n);
        double avg = (double) 7 / 2;         // 나누기 전에 바꿔야 3.5

        // 람다: ->, 함수형 인터페이스에 담고 메서드로 부른다
        BinaryOperator<Integer> add = (a, b) -> a + b;
        Function<String, Integer> length = String::length;
        var doubled = List.of(1, 2).stream().map(x -> x * 2).toList();

        System.out.println(s + " " + avg + " " + add.apply(1, 2) + " " + length.apply("abc") + " " + doubled);
    }
}
```
