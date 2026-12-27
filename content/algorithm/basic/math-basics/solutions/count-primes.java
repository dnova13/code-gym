import java.util.*;

public class Main {
    static int countPrimes(int n) {
        // <solve> return -1;
        boolean[] crossed = new boolean[n + 1]; // 소수가 아니라고 지운 수
        int count = 0;
        for (int p = 2; p <= n; p++) {
            if (⟦crossed[p]⟧) continue;
            ⟦count++⟧; // 여기까지 안 지워졌으면 소수다
            for (long x = ⟦(long) p * p⟧; x <= n; x ⟦+= p⟧) crossed[(int) x] = true;
        }
        return count;
        // <end>
    }

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        int n = Integer.parseInt(in.nextToken());
        System.out.println(countPrimes(n));
    }
}
