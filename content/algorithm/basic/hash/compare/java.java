import java.util.*;

public class Main {
    static int firstRepeat(int[] a) {
        Set<Integer> seen = new HashSet<>();
        for (int x : a) {
            if (!seen.add(x)) return x; // 이미 있으면 add가 거짓을 준다
        }
        return -1;
    }

    public static void main(String[] args) {
        System.out.println(firstRepeat(new int[]{3, 8, 5, 8, 3}));
        System.out.println(firstRepeat(new int[]{1, 2, 3}));
    }
}
