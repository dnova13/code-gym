import java.util.*;

public class Main {
    // <solve> static int[] countPapers(int n, int[][] g) {
    // <solve>     return new int[0];
    // <solve> }
    static boolean same(int[][] g, int y, int x, int size) {
        for (int r = y; r < y + size; r++) {
            for (int c = x; c < x + size; c++) if (⟦g[r][c] != g[y][x]⟧) return false;
        }
        return true;
    }

    static void cut(int[][] g, int y, int x, int size, int[] count) {
        if (same(g, y, x, size)) {
            ⟦count[g[y][x]]++⟧;
            return;
        }
        int half = ⟦size / 2⟧;
        for (int i = 0; i < 4; i++) cut(g, ⟦y + i / 2 * half⟧, x + i % 2 * half, half, count);
    }

    static int[] countPapers(int n, int[][] g) {
        int[] count = new int[2];
        cut(g, 0, 0, n, count);
        return count;
    }
    // <end>

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        int n = Integer.parseInt(in.nextToken());
        int[][] g = new int[n][n];
        for (int[] row : g) {
            for (int i = 0; i < n; i++) row[i] = Integer.parseInt(in.nextToken());
        }
        var out = new StringJoiner(" ");
        for (var x : countPapers(n, g)) out.add(String.valueOf(x));
        System.out.println(out);
    }
}
