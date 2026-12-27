import java.util.*;

public class Main {
    static int[] circleOut(int n, int k) {
        // <solve> return new int[0];
        int[] next = new int[n], order = new int[n]; // next[i]: i번 사람의 바로 다음 사람
        for (int i = 0; i < n; i++) next[i] = ⟦(i + 1) % n⟧; // 마지막은 처음으로 이어진다
        int prev = n - 1;
        for (int i = 0; i < n; i++) {
            for (int step = 1; step < k; step++) prev = ⟦next[prev]⟧;
            int gone = next[prev];
            next[prev] = ⟦next[gone]⟧; // 건너뛰게 이으면 빠진다
            order[i] = gone + 1;
        }
        return order;
        // <end>
    }

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        int n = Integer.parseInt(in.nextToken());
        int k = Integer.parseInt(in.nextToken());
        var out = new StringJoiner(" ");
        for (int x : circleOut(n, k)) out.add(String.valueOf(x));
        System.out.println(out);
    }
}
