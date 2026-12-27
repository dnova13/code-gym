import java.util.*;

public class Main {
    static class Node {
        int value;
        Node next;
        Node(int value, Node next) { this.value = value; this.next = next; }
    }

    static List<Integer> reversed(int[] a) {
        // <solve> return List.of();
        Node head = null;
        for (int i = a.length - 1; i >= 0; i--) head = new Node(a[i], head);

        Node prev = ⟦null⟧;
        for (Node node = head; node != null; ) {
            Node next = ⟦node.next⟧;
            node.next = ⟦prev⟧;
            prev = ⟦node⟧;
            node = next;
        }

        List<Integer> out = new ArrayList<>();
        for (Node node = ⟦prev⟧; node != null; node = node.next) out.add(node.value);
        return out;
        // <end>
    }

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        int n = Integer.parseInt(in.nextToken());
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = Integer.parseInt(in.nextToken());
        var out = new StringJoiner(" ");
        for (var x : reversed(a)) out.add(String.valueOf(x));
        System.out.println(out);
    }
}
