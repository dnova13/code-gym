import java.util.*;

public class Main {
    record Node(int value, Node next) {}

    static int middle(int[] a) {
        Node head = null;
        for (int i = a.length - 1; i >= 0; i--) head = new Node(a[i], head); // 뒤에서부터 잇는다
        Node slow = head, fast = head;
        while (fast != null && fast.next() != null) { // 토끼는 두 칸, 거북이는 한 칸
            slow = slow.next();
            fast = fast.next().next();
        }
        return slow.value();
    }

    public static void main(String[] args) {
        System.out.println(middle(new int[]{1, 2, 3, 4, 5}));
    }
}
