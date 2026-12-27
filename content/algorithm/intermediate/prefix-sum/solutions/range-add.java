import java.util.*;

public class Main {
    static int[] addRanges(int n, int[][] gifts) {
        // <solve> return new int[0];
        int[] diff = new int[n + 1]; // diff[i]: 바로 앞 칸보다 얼마나 늘었나
        for (int[] gift : gifts) {
            diff[gift[0] - 1] ⟦+=⟧ gift[2];
            diff[⟦gift[1]⟧] ⟦-=⟧ gift[2]; // 구간이 끝난 다음 칸에서 되돌린다
        }
        for (int i = 1; i < n; i++) diff[i] += ⟦diff[i - 1]⟧;
        return Arrays.copyOf(diff, n);
        // <end>
    }

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        int n = Integer.parseInt(in.nextToken());
        int q = Integer.parseInt(in.nextToken());
        int[][] gifts = new int[q][3];
        for (int[] row : gifts) {
            for (int i = 0; i < 3; i++) row[i] = Integer.parseInt(in.nextToken());
        }
        var out = new StringJoiner(" ");
        for (int x : addRanges(n, gifts)) out.add(String.valueOf(x));
        System.out.println(out);
    }
}
