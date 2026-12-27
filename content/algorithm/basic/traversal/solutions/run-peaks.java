import java.util.*;

public class Main {
    static int countPeaks(int[] a) {
        // <solve> return -1;
        int count = 0;
        for (int i = ⟦1⟧; i < ⟦a.length - 1⟧; i++) { // 양쪽 끝은 이웃이 하나라 뺀다
            if (⟦a[i - 1] < a[i] && a[i] > a[i + 1]⟧) count++;
        }
        return count;
        // <end>
    }

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        int n = Integer.parseInt(in.nextToken());
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = Integer.parseInt(in.nextToken());
        System.out.println(countPeaks(a));
    }
}
