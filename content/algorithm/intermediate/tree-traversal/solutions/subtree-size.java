import java.util.*;

public class Main {
    static int[] teamSizes(int[] boss) {
        // <solve> return new int[0];
        int[] size = new int[boss.length];
        for (int i = ⟦boss.length - 1⟧; i ⟦>= 1⟧; i--) { // 부하가 늘 뒤에 있으니 뒤에서부터 보면 부하가 먼저 끝난다
            size[⟦boss[i] - 1⟧] += ⟦size[i] + 1⟧; // 내 부하들과 나
        }
        return size;
        // <end>
    }

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        int n = Integer.parseInt(in.nextToken());
        int[] boss = new int[n];
        for (int i = 0; i < n; i++) boss[i] = Integer.parseInt(in.nextToken());
        var out = new StringJoiner(" ");
        for (int x : teamSizes(boss)) out.add(String.valueOf(x));
        System.out.println(out);
    }
}
