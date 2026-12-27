import java.util.*;

public class Main {
    static int[] answerAll(int[] a, int[][] queries) {
        // <solve> return new int[0];
        int n = a.length, count = 0;
        int[] tree = new int[2 * n], answers = new int[queries.length]; // n번부터가 원래 값, i번은 2i와 2i+1 중 작은 값
        System.arraycopy(a, 0, tree, n, n);
        for (int i = n - 1; i > 0; i--) tree[i] = Math.min(tree[2 * i], tree[2 * i + 1]);
        for (int[] query : queries) {
            int x = query[1], y = query[2];
            if (query[0] == 1) {
                int i = ⟦n + x - 1⟧;
                tree[i] = y;
                while (⟦i > 1⟧) { // 위로 올라가며 다시 고른다
                    i /= 2;
                    tree[i] = ⟦Math.min(tree[2 * i], tree[2 * i + 1])⟧;
                }
                continue;
            }
            int best = ⟦Integer.MAX_VALUE⟧;
            for (int l = n + x - 1, r = n + y; l < r; l /= 2, r /= 2) { // l은 넣고 r은 뺀 구간
                if (⟦l % 2 == 1⟧) best = Math.min(best, tree[l++]);
                if (r % 2 == 1) best = Math.min(best, tree[--r]);
            }
            answers[count++] = best;
        }
        return Arrays.copyOf(answers, count);
        // <end>
    }

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        int n = Integer.parseInt(in.nextToken());
        int q = Integer.parseInt(in.nextToken());
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = Integer.parseInt(in.nextToken());
        int[][] queries = new int[q][3];
        for (int[] row : queries) {
            for (int i = 0; i < 3; i++) row[i] = Integer.parseInt(in.nextToken());
        }
        var out = new StringJoiner(" ");
        for (int x : answerAll(a, queries)) out.add(String.valueOf(x));
        System.out.println(out);
    }
}
