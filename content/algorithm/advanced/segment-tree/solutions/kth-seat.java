import java.util.*;

public class Main {
    static List<Integer> takeSeats(int n, int[] ks) {
        // <solve> return List.of();
        int size = 1;
        while (size < n) size *= 2;
        int[] empty = new int[2 * size]; // 칸마다 그 아래의 빈자리 수
        for (int i = 0; i < n; i++) empty[size + i] = 1;
        for (int i = size - 1; i >= 1; i--) empty[i] = ⟦empty[2 * i] + empty[2 * i + 1]⟧;
        List<Integer> seats = new ArrayList<>();
        for (int k : ks) {
            int at = 1;
            ⟦empty[at]--⟧;
            while (⟦at < size⟧) {
                at *= 2; // 왼쪽 아래로
                if (⟦empty[at] < k⟧) {
                    k -= ⟦empty[at]⟧;
                    at++; // 오른쪽으로
                }
                empty[at]--;
            }
            seats.add(⟦at - size + 1⟧);
        }
        return seats;
        // <end>
    }

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        int n = Integer.parseInt(in.nextToken());
        int q = Integer.parseInt(in.nextToken());
        int[] ks = new int[q];
        for (int i = 0; i < q; i++) ks[i] = Integer.parseInt(in.nextToken());
        var out = new StringJoiner("\n");
        for (var x : takeSeats(n, ks)) out.add(String.valueOf(x));
        System.out.println(out);
    }
}
