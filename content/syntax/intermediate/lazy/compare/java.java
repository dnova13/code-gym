import java.util.function.Supplier;
import java.util.stream.*;

public class Main {
    static <T> Supplier<T> lazy(Supplier<T> make) { // 한 번만 계산하고 기억한다
        return new Supplier<>() {
            private T value;
            private boolean done;
            public T get() {
                if (!done) {
                    value = make.get();
                    done = true;
                }
                return value;
            }
        };
    }

    public static void main(String[] args) {
        Supplier<String> config = lazy(() -> {
            System.out.println("설정 읽기");
            return "운영";
        });
        System.out.println("시작");
        System.out.println(config.get() + " " + config.get());

        var fib = Stream.iterate(new int[]{0, 1}, p -> new int[]{p[1], p[0] + p[1]}).map(p -> p[0]);
        System.out.println(fib.limit(8).toList());

        System.out.println(IntStream.iterate(1, n -> n + 1) // 끝이 없지만 필요한 만큼만
                .map(n -> n * 2)
                .filter(n -> n % 3 == 0)
                .findFirst().getAsInt());
    }
}
