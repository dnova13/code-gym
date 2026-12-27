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

> 지금은 준비된 핵심 주제만 담았습니다. 주제가 늘어나면 이 요약도 함께 늘어납니다.
