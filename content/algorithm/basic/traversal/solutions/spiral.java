import java.util.*;

public class Main {
    static int[] spiral(int h, int w, int[][] g) {
        // <solve> return new int[0];
        int[] out = new int[h * w];
        int k = 0, top = 0, bottom = h - 1, left = 0, right = w - 1;
        while (⟦top <= bottom && left <= right⟧) {
            for (int x = left; x <= right; x++) out[k++] = g[top][x];
            ⟦top++⟧;
            for (int y = top; y <= bottom; y++) out[k++] = g[y][⟦right⟧];
            right--;
            if (⟦top <= bottom⟧) for (int x = right; x >= left; x--) out[k++] = g[bottom][x];
            bottom--;
            if (left <= right) for (int y = bottom; y >= ⟦top⟧; y--) out[k++] = g[y][left];
            left++;
        }
        return out;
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
        var out = new StringJoiner(" ");
        for (var x : spiral(h, w, g)) out.add(String.valueOf(x));
        System.out.println(out);
    }
}
