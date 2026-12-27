import java.util.concurrent.*;

public class Main {
    static int load(int id) {
        try {
            Thread.sleep(100);
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }
        return id * 10;
    }

    public static void main(String[] args) {
        var a = CompletableFuture.supplyAsync(() -> load(1));  // 동시에 시작
        var b = CompletableFuture.supplyAsync(() -> load(2));
        System.out.println(a.join() + b.join());

        // Java 21의 가상 스레드
        try (var pool = Executors.newVirtualThreadPerTaskExecutor()) {
            pool.submit(() -> System.out.println("가상 스레드: " + load(3)));
        }   // 여기서 모두 끝날 때까지 기다린다
    }
}
