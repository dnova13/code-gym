import java.util.*;

public class Main {
    static int treeDepth(int[] a) {
        // <solve> return -1;
        int[][] child = new int[a.length][2]; // child[i]: i번째 값의 왼쪽과 오른쪽. 0은 없음
        int deepest = 1;
        for (int i = 1; i < a.length; i++) {
            int at = 0, depth = 2; // 맨 위는 늘 처음 넣은 값
            while (true) {
                int side = ⟦a[i] < a[at]⟧ ? 0 : 1; // 0은 왼쪽, 1은 오른쪽
                if (child[at][side] == ⟦0⟧) {
                    child[at][side] = ⟦i⟧; // 빈자리를 만났다
                    break;
                }
                at = ⟦child[at][side]⟧;
                depth++;
            }
            deepest = Math.max(deepest, depth);
        }
        return deepest;
        // <end>
    }

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        int n = Integer.parseInt(in.nextToken());
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = Integer.parseInt(in.nextToken());
        System.out.println(treeDepth(a));
    }
}
