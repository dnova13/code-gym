import java.util.*;

public class Main {
    static int fewestSwitches(int n, List<String> switches) {
        // <solve> return -1;
        int m = switches.size(), all = ⟦(1 << n) - 1⟧, best = -1; // all: n개가 모두 켜진 모습
        int[] light = switches.stream().mapToInt(s -> Integer.parseInt(s, ⟦2⟧)).toArray(); // 2진수로 읽는다
        for (int pick = 0; pick < ⟦1 << m⟧; pick++) { // 누를 스위치를 고르는 모든 방법
            int on = 0;
            for (int i = 0; i < m; i++) {
                if (⟦(pick >> i & 1) == 1⟧) on ⟦^=⟧ light[i]; // 켜진 것은 꺼지고 꺼진 것은 켜진다
            }
            int count = Integer.bitCount(pick);
            if (on == all && (best < 0 || count < best)) best = count;
        }
        return best;
        // <end>
    }

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        int n = Integer.parseInt(in.nextToken());
        int m = Integer.parseInt(in.nextToken());
        List<String> switches = new ArrayList<>();
        for (int i = 0; i < m; i++) switches.add(in.nextToken());
        System.out.println(fewestSwitches(n, switches));
    }
}
