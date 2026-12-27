import java.util.*;

public class Main {
    static int powerMod(int a, int b, int m) {
        // <solve> return -1;
        long result = ⟦1 % m⟧, base = a % m;
        for (; b > 0; ⟦b /= 2⟧) {
            if (⟦b % 2 == 1⟧) result = result * base % m; // 홀수면 하나를 꺼내 곱한다
            base = ⟦base * base % m⟧; // 밑을 제곱하면 지수가 반이 된다
        }
        return (int) result;
        // <end>
    }

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        int a = Integer.parseInt(in.nextToken());
        int b = Integer.parseInt(in.nextToken());
        int m = Integer.parseInt(in.nextToken());
        System.out.println(powerMod(a, b, m));
    }
}
