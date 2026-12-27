import java.util.*;

public class Main {
    static int countSplits(int n, int k) {
        // <solve> return -1;
        if (n == 0) return ⟦1⟧; // 딱 맞게 나눴다
        if (⟦n < 0 || k == 0⟧) return 0; // 넘쳤거나 쓸 수 있는 크기가 없다
        return ⟦countSplits(n - k, k)⟧ // k개짜리 무더기를 하나 만든다
             + ⟦countSplits(n, k - 1)⟧; // k개짜리는 이제 안 만든다
        // <end>
    }

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        int n = Integer.parseInt(in.nextToken());
        int k = Integer.parseInt(in.nextToken());
        System.out.println(countSplits(n, k));
    }
}
