import java.util.*;

public class Main {
    static class SumTree {
        private final int size;
        private final int[] tree;

        SumTree(int[] a) {
            size = Integer.highestOneBit(2 * a.length - 1); // n 이상인 2의 거듭제곱
            tree = new int[2 * size];
            for (int i = 0; i < a.length; i++) set(i, a[i]);
        }

        void set(int at, int value) {
            int i = at + size;
            tree[i] = value;
            for (i /= 2; i >= 1; i /= 2) tree[i] = tree[2 * i] + tree[2 * i + 1];
        }

        int sum(int from, int to) { // 양 끝을 포함
            int total = 0;
            for (int l = from + size, r = to + size + 1; l < r; l /= 2, r /= 2) {
                if (l % 2 == 1) total += tree[l++];
                if (r % 2 == 1) total += tree[--r];
            }
            return total;
        }
    }

    static List<Integer> sums(int[] a) {
        SumTree tree = new SumTree(a);
        int before = tree.sum(1, 3);
        tree.set(1, 5);
        return List.of(before, tree.sum(1, 3), tree.sum(0, 1));
    }

    public static void main(String[] args) {
        System.out.println(sums(new int[]{3, 1, 4, 6}));
    }
}
