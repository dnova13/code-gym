import java.util.*;

public class Main {
    static List<Integer> liveSales(int[] a, int[][] events) {
        // <solve> return List.of();
        int size = 1;
        while (size < a.length) size *= 2;
        int[] tree = new int[2 * size];
        for (int i = 0; i < a.length; i++) tree[⟦size + i⟧] = a[i];
        for (int i = size - 1; i >= 1; i--) tree[i] = ⟦tree[2 * i] + tree[2 * i + 1]⟧;
        List<Integer> out = new ArrayList<>();
        for (int[] event : events) {
            if (event[0] == 1) {
                int i = size + event[1];
                tree[i] = event[2];
                while (i > 1) { // 위로 올라가며 고친다
                    i = ⟦i / 2⟧;
                    tree[i] = tree[2 * i] + tree[2 * i + 1];
                }
            } else {
                int sum = 0;
                for (int l = size + event[1], r = ⟦size + event[2] + 1⟧; l < r; l /= 2, r /= 2) {
                    if (⟦l % 2 == 1⟧) sum += tree[l++];
                    if (r % 2 == 1) sum += tree[⟦--r⟧];
                }
                out.add(sum);
            }
        }
        return out;
        // <end>
    }

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        int n = Integer.parseInt(in.nextToken());
        int q = Integer.parseInt(in.nextToken());
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = Integer.parseInt(in.nextToken());
        int[][] events = new int[q][3];
        for (int[] row : events) {
            for (int i = 0; i < 3; i++) row[i] = Integer.parseInt(in.nextToken());
        }
        var out = new StringJoiner("\n");
        for (var x : liveSales(a, events)) out.add(String.valueOf(x));
        System.out.println(out);
    }
}
