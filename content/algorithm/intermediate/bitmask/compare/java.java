import java.util.*;

public class Main {
    static int subsetSum(int[] a, int target) {
        int count = 0;
        for (int mask = 0; mask < 1 << a.length; mask++) { // 모든 부분집합
            int sum = 0;
            for (int i = 0; i < a.length; i++) if ((mask >> i & 1) == 1) sum += a[i];
            if (sum == target) count++;
        }
        return count;
    }

    public static void main(String[] args) {
        System.out.println(subsetSum(new int[]{3, 1, 4, 2}, 5));
    }
}
