import java.util.*;

public class Main {
    static int[] lonelyPair(int[] a) {
        // <solve> return new int[0];
        int mixed = 0;
        for (int x : a) mixed ⟦^=⟧ x; // 두 번호의 XOR만 남는다
        int bit = ⟦mixed & -mixed⟧; // 두 번호가 다른 비트 하나
        int first = 0;
        for (int x : a) if (⟦(x & bit) != 0⟧) first ^= x;
        int second = ⟦mixed ^ first⟧;
        return new int[]{Math.min(first, second), Math.max(first, second)};
        // <end>
    }

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        int n = Integer.parseInt(in.nextToken());
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = Integer.parseInt(in.nextToken());
        var out = new StringJoiner(" ");
        for (var x : lonelyPair(a)) out.add(String.valueOf(x));
        System.out.println(out);
    }
}
