import java.lang.ref.*;
import java.util.*;

public class Main {
    static class LruCache<K, V> extends LinkedHashMap<K, V> { // 크기가 정해진 캐시는 새지 않는다
        private final int limit;
        LruCache(int limit) {
            super(16, 0.75f, true); // true: 쓴 순서대로 둔다
            this.limit = limit;
        }
        @Override protected boolean removeEldestEntry(Map.Entry<K, V> eldest) { return size() > limit; }
    }

    static int depth(int n) { return depth(n + 1); }

    public static void main(String[] args) {
        long total = 0;
        for (int i = 0; i < 200_000; i++) {
            byte[] temp = new byte[10_000]; // 모두 2GB지만 바로 버려지므로 괜찮다
            total += temp.length;
        }
        System.out.println(total / 1_000_000 + "MB를 만들었지만 멀쩡함");

        try {
            depth(0);
        } catch (StackOverflowError e) {
            System.out.println("스택이 넘침");
        }

        LruCache<String, Integer> cache = new LruCache<>(2);
        cache.put("a", 1);
        cache.put("b", 2);
        cache.get("a");
        cache.put("c", 3); // 가장 오래 안 쓴 b가 나간다
        System.out.println(cache.keySet());

        Object strong = new Object();
        WeakReference<Object> weak = new WeakReference<>(strong); // GC를 막지 않는 참조
        System.out.println(weak.get() == strong);
    }
}
