import java.util.*;

public class Main {
    static int maxMeetings(int[][] rows) {
        // <solve> return -1;
        Arrays.sort(rows, Comparator.comparingInt(row -> ⟦row[1]⟧));
        int count = 0, free = 0; // free: 회의실이 비는 시각
        for (int[] row : rows) {
            if (⟦row[0] >= free⟧) {
                count++;
                free = ⟦row[1]⟧;
            }
        }
        return count;
        // <end>
    }

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        int n = Integer.parseInt(in.nextToken());
        int[][] rows = new int[n][2];
        for (int[] row : rows) {
            for (int i = 0; i < 2; i++) row[i] = Integer.parseInt(in.nextToken());
        }
        System.out.println(maxMeetings(rows));
    }
}
