import java.util.*;

public class Main {
    static int longestGrowth(int[] a) {
        int[] dp = new int[a.length]; // dp[i]: a[i]로 끝나는 가장 긴 길이
        for (int i = 0; i < a.length; i++) {
            dp[i] = 1; // 나 혼자
            for (int j = 0; j < i; j++) { // 앞에 있는 더 작은 값 뒤에 붙는다
                if (a[j] < a[i]) dp[i] = Math.max(dp[i], dp[j] + 1);
            }
        }
        return Arrays.stream(dp).max().getAsInt();
    }

    public static void main(String[] args) {
        int[] a = {3, 1, 4, 1, 5, 9, 2, 6};
        System.out.println(longestGrowth(a));
    }
}
