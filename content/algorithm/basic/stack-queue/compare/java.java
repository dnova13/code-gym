import java.util.*;

public class Main {
    static int lastPerson(int n, int k) {
        Queue<Integer> line = new ArrayDeque<>(); // 둥글게 앉아 k번째마다 나간다
        for (int i = 1; i <= n; i++) line.add(i);
        while (line.size() > 1) {
            for (int i = 1; i < k; i++) line.add(line.poll()); // 맨 뒤로 보낸다
            line.poll();
        }
        return line.peek();
    }

    public static void main(String[] args) {
        System.out.println(lastPerson(7, 3));
    }
}
