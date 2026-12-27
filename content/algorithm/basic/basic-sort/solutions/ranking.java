import java.util.*;

public class Main {
    static List<Integer> ranking(int[][] rows) {
        // <solve> return List.of();
        List<Integer> ids = new ArrayList<>();
        for (int i = 0; i < rows.length; i++) ids.add(i + 1);
        ids.sort(Comparator.⟦<Integer>comparingInt⟧(id -> ⟦-rows[id - 1][0]⟧)
            .⟦thenComparingInt⟧(id -> rows[id - 1][1])
            .thenComparingInt(id -> id));
        return ids;
        // <end>
    }

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        int n = Integer.parseInt(in.nextToken());
        int[][] rows = new int[n][2];
        for (int[] row : rows) {
            for (int i = 0; i < 2; i++) row[i] = Integer.parseInt(in.nextToken());
        }
        var out = new StringJoiner(" ");
        for (var x : ranking(rows)) out.add(String.valueOf(x));
        System.out.println(out);
    }
}
