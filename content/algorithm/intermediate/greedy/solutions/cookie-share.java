import java.util.*;

public class Main {
    static int happyKids(int[] want, int[] size) {
        // <solve> return -1;
        Arrays.sort(want);
        Arrays.sort(⟦size⟧);
        int kid = 0;
        for (int cookie : size) { // 작은 과자부터
            if (⟦kid < want.length⟧ && ⟦cookie >= want[kid]⟧) ⟦kid++⟧; // 모자라면 이 과자는 버린다
        }
        return kid;
        // <end>
    }

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        int n = Integer.parseInt(in.nextToken());
        int m = Integer.parseInt(in.nextToken());
        int[] want = new int[n];
        for (int i = 0; i < n; i++) want[i] = Integer.parseInt(in.nextToken());
        int[] size = new int[m];
        for (int i = 0; i < m; i++) size[i] = Integer.parseInt(in.nextToken());
        System.out.println(happyKids(want, size));
    }
}
