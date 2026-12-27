import java.util.*;

public class Main {
    static int smallestTeam(int s, int[] people) {
        // <solve> return -1;
        int all = ⟦(1 << s) - 1⟧, best = -1;
        for (int team = 0; team < ⟦1 << people.length⟧; team++) {
            int skills = 0;
            for (int i = 0; i < people.length; i++) {
                if ((⟦team >> i & 1⟧) == 1) skills ⟦|=⟧ people[i];
            }
            int size = Integer.⟦bitCount⟧(team);
            if (skills == all && (best == -1 || size < best)) best = size;
        }
        return best;
        // <end>
    }

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        int n = Integer.parseInt(in.nextToken());
        int s = Integer.parseInt(in.nextToken());
        int[] people = new int[n];
        for (int i = 0; i < n; i++) people[i] = Integer.parseInt(in.nextToken());
        System.out.println(smallestTeam(s, people));
    }
}
