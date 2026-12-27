import java.util.*;

public class Main {
    static void visit(int[][] tree, int node, List<Integer> out) {
        if (node == -1) return;
        visit(tree, tree[node][0], out);
        out.add(node); // 이 줄이 맨 위면 전위, 맨 아래면 후위
        visit(tree, tree[node][1], out);
    }

    static List<Integer> inorder(int[][] tree) {
        List<Integer> out = new ArrayList<>();
        visit(tree, 0, out);
        return out;
    }

    public static void main(String[] args) {
        System.out.println(inorder(new int[][]{{1, 2}, {3, 4}, {-1, -1}, {-1, -1}, {-1, -1}}));
    }
}
