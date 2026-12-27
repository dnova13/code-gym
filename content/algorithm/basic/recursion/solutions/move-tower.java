import java.util.*;

public class Main {
    // <solve> static List<String> moveTower(int n) {
    // <solve>     return List.of();
    // <solve> }
    static void move(int count, int from, int to, List<String> moves) {
        if (count == ⟦0⟧) return;
        int rest = ⟦6 - from - to⟧; // 남는 막대
        move(count - 1, from, ⟦rest⟧, moves);
        moves.add(from + ">" + to);
        move(count - 1, ⟦rest⟧, to, moves);
    }

    static List<String> moveTower(int n) {
        List<String> moves = new ArrayList<>();
        move(n, 1, 3, moves);
        return moves;
    }
    // <end>

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        int n = Integer.parseInt(in.nextToken());
        var out = new StringJoiner("\n");
        for (var x : moveTower(n)) out.add(String.valueOf(x));
        System.out.println(out);
    }
}
