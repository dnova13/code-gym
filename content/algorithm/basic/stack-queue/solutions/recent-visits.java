import java.util.*;

public class Main {
    static int[] recentVisits(int span, int[] times) {
        // <solve> return new int[0];
        int[] counts = new int[times.length];
        Queue<Integer> recent = new ArrayDeque<>();
        for (int i = 0; i < times.length; i++) {
            recent.⟦add⟧(times[i]);
            while (recent.peek() < ⟦times[i] - span⟧) recent.⟦poll()⟧;
            counts[i] = recent.⟦size()⟧;
        }
        return counts;
        // <end>
    }

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        int n = Integer.parseInt(in.nextToken());
        int span = Integer.parseInt(in.nextToken());
        int[] times = new int[n];
        for (int i = 0; i < n; i++) times[i] = Integer.parseInt(in.nextToken());
        var out = new StringJoiner(" ");
        for (var x : recentVisits(span, times)) out.add(String.valueOf(x));
        System.out.println(out);
    }
}
