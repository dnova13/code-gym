import java.util.*;

public class Main {
    static int maxWindow(int[] a, int k) {
        int sum = 0, best = Integer.MIN_VALUE;
        for (int r = 0; r < a.length; r++) {
            sum += a[r];
            if (r >= k) sum -= a[r - k]; // 크기를 넘으면 맨 왼쪽을 뺀다
            if (r >= k - 1) best = Math.max(best, sum);
        }
        return best;
    }

    public static void main(String[] args) {
        System.out.println(maxWindow(new int[]{1, 5, 2, 7, 3}, 2));
    }
}
