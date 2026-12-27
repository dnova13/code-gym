import java.util.*;
import java.util.function.Function;

public class Main {
    static class Box<T> {
        private final T value;
        Box(T value) { this.value = value; }
        T get() { return value; }
        <R> Box<R> map(Function<T, R> f) { return new Box<>(f.apply(value)); }
    }

    static <T extends Comparable<T>> T biggest(List<T> items) { // 비교할 수 있는 타입만
        T best = items.get(0);
        for (T item : items) if (item.compareTo(best) > 0) best = item;
        return best;
    }

    static double sum(List<? extends Number> nums) { // 읽기만: Number의 자식이면 모두
        double total = 0;
        for (Number n : nums) total += n.doubleValue();
        return total;
    }

    public static void main(String[] args) {
        System.out.println(new Box<>(3).map(n -> "숫자 " + n).get());
        System.out.println(biggest(List.of(3, 9, 4)) + " " + biggest(List.of("b", "a")));
        System.out.println(sum(List.of(1, 2)) + " " + sum(List.of(1.5)));
        // 실행할 때는 타입이 지워져 있다
        System.out.println(new ArrayList<String>().getClass() == new ArrayList<Integer>().getClass());
    }
}
