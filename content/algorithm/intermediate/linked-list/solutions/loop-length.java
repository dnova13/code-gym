import java.util.*;

public class Main {
    static int loopLength(int[] next) {
        // <solve> return -1;
        int slow = 0, fast = 0;
        do {
            if (fast == -1 || ⟦next[fast] == -1⟧) return 0; // 밖으로 나갔다
            slow = next[slow];
            fast = ⟦next[next[fast]]⟧;
        } while (⟦slow != fast⟧);

        int count = 1;
        for (int at = next[slow]; at != ⟦slow⟧; at = next[at]) count++;
        return count;
        // <end>
    }

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        int n = Integer.parseInt(in.nextToken());
        int[] next = new int[n];
        for (int i = 0; i < n; i++) next[i] = Integer.parseInt(in.nextToken());
        System.out.println(loopLength(next));
    }
}
