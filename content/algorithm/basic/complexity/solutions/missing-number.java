import java.util.*;

public class Main {
    static int missingNumber(int[] a) {
        // <solve> return -1;
        long last = a.length + 1;
        long sum = ⟦last * (last + 1) / 2⟧; // 1부터 last까지의 합. int로는 넘친다
        for (int x : a) sum ⟦-=⟧ x;
        return (int) sum;
        // <end>
    }

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        int n = Integer.parseInt(in.nextToken());
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = Integer.parseInt(in.nextToken());
        System.out.println(missingNumber(a));
    }
}
