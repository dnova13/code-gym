import java.util.*;

public class Main {
    static int[] meetingTown(int n, int[][] roads) {
        // <solve> return new int[0];
        int[][] d = new int[n][n];
        for (int i = 0; i < n; i++) {
            Arrays.fill(d[i], 1_000_000); // 답보다 큰 수
            d[i][i] = ⟦0⟧;
        }
        for (int[] road : roads) {
            int a = road[0], b = road[1];
            d[a][b] = d[b][a] = ⟦Math.min(d[a][b], road[2])⟧;
        }
        for (int ⟦k⟧ = 0; k < n; k++) { // 거쳐 가는 마을이 맨 바깥
            for (int i = 0; i < n; i++) {
                for (int j = 0; j < n; j++) d[i][j] = Math.min(d[i][j], ⟦d[i][k] + d[k][j]⟧);
            }
        }
        int[] best = {-1, Integer.MAX_VALUE};
        for (int i = 0; i < n; i++) {
            int worst = Arrays.stream(d[i]).⟦max()⟧.getAsInt();
            if (⟦worst < best[1]⟧) best = new int[]{i, worst};
        }
        return best;
        // <end>
    }

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        int n = Integer.parseInt(in.nextToken());
        int m = Integer.parseInt(in.nextToken());
        int[][] roads = new int[m][3];
        for (int[] row : roads) {
            for (int i = 0; i < 3; i++) row[i] = Integer.parseInt(in.nextToken());
        }
        var out = new StringJoiner(" ");
        for (var x : meetingTown(n, roads)) out.add(String.valueOf(x));
        System.out.println(out);
    }
}
