import java.util.*;

public class Main {
    static int stairs(int n) {
        int[] ways = new int[n + 1]; // ways[i]: i칸을 오르는 방법의 수
        ways[0] = 1;
        for (int i = 1; i <= n; i++) {
            ways[i] = ways[i - 1] + (i >= 2 ? ways[i - 2] : 0); // 마지막에 한 칸 또는 두 칸
        }
        return ways[n];
    }

    public static void main(String[] args) {
        System.out.println(stairs(10));
    }
}
