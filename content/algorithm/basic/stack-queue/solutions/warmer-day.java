import java.util.*;

public class Main {
    static int[] daysToWait(int[] temps) {
        // <solve> return new int[0];
        int[] wait = new int[temps.length];
        Deque<Integer> open = new ArrayDeque<>(); // 아직 답을 못 찾은 날의 번호
        for (int i = 0; i < temps.length; i++) {
            while (!open.isEmpty() && ⟦temps[open.peek()] < temps[i]⟧) {
                int day = open.⟦pop()⟧;
                wait[day] = ⟦i - day⟧;
            }
            open.push(⟦i⟧);
        }
        return wait;
        // <end>
    }

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        int n = Integer.parseInt(in.nextToken());
        int[] temps = new int[n];
        for (int i = 0; i < n; i++) temps[i] = Integer.parseInt(in.nextToken());
        var out = new StringJoiner(" ");
        for (var x : daysToWait(temps)) out.add(String.valueOf(x));
        System.out.println(out);
    }
}
