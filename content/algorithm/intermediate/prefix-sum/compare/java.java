import java.util.*;

public class Main {
    static int countSum(int[] a, int k) {
        Map<Integer, Integer> seen = new HashMap<>(Map.of(0, 1)); // 맨 앞의 0도 한 번 나온 것이다
        int sum = 0, count = 0;
        for (int x : a) {
            sum += x;
            count += seen.getOrDefault(sum - k, 0); // sum - 앞의 합 = k
            seen.merge(sum, 1, Integer::sum);
        }
        return count;
    }

    public static void main(String[] args) {
        System.out.println(countSum(new int[]{1, 2, -1, 1, 2}, 3));
    }
}
