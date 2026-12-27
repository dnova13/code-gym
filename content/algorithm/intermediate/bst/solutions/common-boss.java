import java.util.*;

public class Main {
    static int commonBoss(int x, int y, int[][] nodes) {
        // <solve> return -1;
        int now = ⟦1⟧;
        while (true) {
            int value = nodes[now - 1][0];
            if (⟦x < value && y < value⟧) now = ⟦nodes[now - 1][1]⟧; // 둘 다 왼쪽에 있다
            else if (⟦x > value && y > value⟧) now = nodes[now - 1][2]; // 둘 다 오른쪽에 있다
            else return ⟦value⟧; // 여기서 갈라진다
        }
        // <end>
    }

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        int n = Integer.parseInt(in.nextToken());
        int x = Integer.parseInt(in.nextToken());
        int y = Integer.parseInt(in.nextToken());
        int[][] nodes = new int[n][3];
        for (int[] row : nodes) {
            for (int i = 0; i < 3; i++) row[i] = Integer.parseInt(in.nextToken());
        }
        System.out.println(commonBoss(x, y, nodes));
    }
}
