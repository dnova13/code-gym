import java.util.*;

public class Main {
    static int countIslands(int h, int w, int[][] g) {
        // <solve> return -1;
        int count = 0;
        Deque<Integer> stack = new ArrayDeque<>();
        int[][] ways = {{0, 1}, {1, 0}, {0, -1}, {-1, 0}};
        for (int start = 0; start < h * w; start++) {
            if (g[start / w][start % w] == 0) continue;
            ⟦count++⟧;
            g[start / w][start % w] = 0; // 들른 땅은 바다로 바꾼다
            stack.push(start);
            while (⟦!stack.isEmpty()⟧) {
                int at = stack.⟦pop()⟧;
                for (int[] way : ways) {
                    int y = at / w + way[0], x = at % w + way[1];
                    if (y < 0 || y >= h || x < 0 || x >= w || g[y][x] == 0) continue;
                    g[y][x] = ⟦0⟧;
                    stack.push(y * w + x);
                }
            }
        }
        return count;
        // <end>
    }

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        int h = Integer.parseInt(in.nextToken());
        int w = Integer.parseInt(in.nextToken());
        int[][] g = new int[h][w];
        for (int[] row : g) {
            for (int i = 0; i < w; i++) row[i] = Integer.parseInt(in.nextToken());
        }
        System.out.println(countIslands(h, w, g));
    }
}
