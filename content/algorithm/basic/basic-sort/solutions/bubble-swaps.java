import java.util.*;

public class Main {
    static int countSwaps(int[] a) {
        // <solve> return -1;
        int swaps = 0;
        for (int end = a.length - 1; end > 0; end--) {
            for (int i = 0; i < ⟦end⟧; i++) {
                if (⟦a[i] > a[i + 1]⟧) {
                    int temp = a[i];
                    a[i] = ⟦a[i + 1]⟧;
                    a[i + 1] = ⟦temp⟧;
                    swaps++;
                }
            }
        }
        return swaps;
        // <end>
    }

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        int n = Integer.parseInt(in.nextToken());
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = Integer.parseInt(in.nextToken());
        System.out.println(countSwaps(a));
    }
}
