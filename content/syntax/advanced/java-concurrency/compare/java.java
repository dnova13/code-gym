import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.AtomicInteger;

public class Main {
    static int sum(int from, int to) {
        int total = 0;
        for (int i = from; i <= to; i++) total += i;
        return total;
    }

    public static void main(String[] args) throws Exception {
        try (ExecutorService pool = Executors.newFixedThreadPool(4)) { // 끝나면 닫힌다
            Future<Integer> a = pool.submit(() -> sum(1, 50));
            Future<Integer> b = pool.submit(() -> sum(51, 100));
            System.out.println(a.get() + b.get());
        }

        AtomicInteger count = new AtomicInteger();
        Map<String, Integer> words = new ConcurrentHashMap<>();
        try (var pool = Executors.newVirtualThreadPerTaskExecutor()) { // 가벼운 스레드 1000개
            for (int i = 0; i < 1000; i++) {
                String key = i % 2 == 0 ? "짝" : "홀";
                pool.submit(() -> {
                    count.incrementAndGet();
                    words.merge(key, 1, Integer::sum); // 읽고 쓰기를 한 번에
                });
            }
        }
        System.out.println(count.get() + " " + new TreeMap<>(words));

        var price = CompletableFuture.supplyAsync(() -> 100);
        var rate = CompletableFuture.supplyAsync(() -> 3);
        System.out.println(price.thenCombine(rate, (p, r) -> p * r).get()); // 둘 다 끝나면
    }
}
