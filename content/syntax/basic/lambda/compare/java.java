import java.util.*;
import java.util.function.*;

public class Main {
    public static void main(String[] args) {
        IntBinaryOperator add = (a, b) -> a + b;  // 함수형 인터페이스에 담는다
        System.out.println(add.applyAsInt(2, 3));

        List<Integer> nums = List.of(3, 1, 2);
        System.out.println(nums.stream().map(n -> n * 2).toList());
        System.out.println(nums.stream().sorted(Comparator.reverseOrder()).toList());

        Function<String, Integer> length = String::length;  // 메서드 참조
        System.out.println(length.apply("hello"));
    }
}
