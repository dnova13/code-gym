import java.util.*;

public class Main {
    static int minJumps(int[] reach) {
        // <solve> return -1;
        int count = 0;
        int end = 0, far = 0; // 지금 횟수로 갈 수 있는 끝, 한 번 더 뛰면 갈 수 있는 끝
        for (int i = 0; i < ⟦reach.length - 1⟧; i++) {
            far = Math.max(far, ⟦i + reach[i]⟧);
            if (i == ⟦end⟧) {
                if (⟦far == i⟧) return -1; // 더 나아가지 못한다
                count++;
                end = ⟦far⟧;
            }
        }
        return count;
        // <end>
    }

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        int n = Integer.parseInt(in.nextToken());
        int[] reach = new int[n];
        for (int i = 0; i < n; i++) reach[i] = Integer.parseInt(in.nextToken());
        System.out.println(minJumps(reach));
    }
}
