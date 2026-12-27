import java.util.*;

public class Main {
    static class Node {
        final int value;
        Node left, right;
        Node(int value) { this.value = value; }
    }

    /** 넣은 뒤의 맨 위 노드를 돌려준다 */
    static Node insert(Node node, int value) {
        if (node == null) return new Node(value);
        if (value < node.value) node.left = insert(node.left, value); // 작으면 왼쪽
        else node.right = insert(node.right, value); // 크면 오른쪽
        return node;
    }

    /** 왼쪽 → 나 → 오른쪽 순서로 적으면 정렬된 순서가 된다 */
    static void walk(Node node, List<Integer> out) {
        if (node == null) return;
        walk(node.left, out);
        out.add(node.value);
        walk(node.right, out);
    }

    static List<Integer> sortedOrder(int[] a) {
        Node root = null;
        for (int x : a) root = insert(root, x);
        List<Integer> out = new ArrayList<>();
        walk(root, out);
        return out;
    }

    public static void main(String[] args) {
        int[] a = {5, 3, 8, 1, 4};
        var out = new StringJoiner(" ");
        for (int x : sortedOrder(a)) out.add(String.valueOf(x));
        System.out.println(out);
    }
}
