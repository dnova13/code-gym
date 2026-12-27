import java.util.*;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.function.*;

public class Main {
    static UnaryOperator<Integer> discount(int percent) {
        return price -> price * (100 - percent) / 100; // percent를 기억한다
    }

    static IntSupplier counter() {
        AtomicInteger count = new AtomicInteger(); // 변수 대신 객체를 기억한다
        return count::incrementAndGet;
    }

    public static void main(String[] args) {
        var sale = discount(10);
        System.out.println(sale.apply(1000) + " " + sale.apply(500));

        IntSupplier a = counter(), b = counter();
        a.getAsInt();
        System.out.println(a.getAsInt() + " " + b.getAsInt());

        List<Supplier<Integer>> list = new ArrayList<>();
        for (int i = 0; i < 3; i++) {
            int copy = i; // i는 바뀌므로 한 번만 대입하는 변수에 옮긴다
            list.add(() -> copy);
        }
        for (var f : list) System.out.print(f.get() + " ");
        System.out.println();
    }
}
