import java.util.*;

public class Main {
    // <solve> static int countQueens(int n) {
    // <solve>     return -1;
    // <solve> }
    static boolean[] column, sum, diff; // 칸, 줄 + 칸, 줄 - 칸마다 쓰고 있는지

    static void mark(int row, int x, int n, boolean used) {
        column[x] = sum[row + x] = diff[row - x + n] = used;
    }

    static int place(int row, int n) {
        if (row == n) return ⟦1⟧;
        int count = 0;
        for (int x = 0; x < n; x++) {
            if (column[x] || ⟦sum[row + x]⟧ || diff[row - x + n]) continue;
            mark(row, x, n, true);
            count += ⟦place(row + 1, n)⟧;
            mark(row, x, n, ⟦false⟧);
        }
        return count;
    }

    static int countQueens(int n) {
        column = new boolean[n];
        sum = new boolean[2 * n];
        diff = new boolean[2 * n];
        return place(⟦0⟧, n);
    }
    // <end>

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        int n = Integer.parseInt(in.nextToken());
        System.out.println(countQueens(n));
    }
}
