import java.util.*;

public class Main {
    static int find(int[] parent, int x) { // 묶음의 대표
        while (parent[x] != x) x = parent[x] = parent[parent[x]]; // 한 칸 건너뛰어 붙인다
        return x;
    }

    static int groupCount(int n, int[][] pairs) {
        int[] parent = new int[n];
        for (int i = 0; i < n; i++) parent[i] = i; // 처음에는 모두 자기가 대표
        int groups = n;
        for (int[] pair : pairs) {
            int a = find(parent, pair[0]), b = find(parent, pair[1]);
            if (a == b) continue; // 이미 같은 묶음
            parent[a] = b; // 대표끼리 잇는다
            groups--;
        }
        return groups;
    }

    public static void main(String[] args) {
        System.out.println(groupCount(6, new int[][]{{0, 1}, {2, 3}, {1, 3}, {0, 2}}));
    }
}
