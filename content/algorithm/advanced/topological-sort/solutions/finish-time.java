import java.util.*;

public class Main {
    static int finishTime(int[] time, int[][] rules) {
        // <solve> return -1;
        int n = time.length, answer = 0;
        List<List<Integer>> after = new ArrayList<>();
        for (int i = 0; i <= n; i++) after.add(new ArrayList<>());
        int[] left = new int[n + 1], start = new int[n + 1]; // 안 끝난 앞일의 수, 시작할 수 있는 가장 이른 때
        for (int[] r : rules) {
            after.get(r[0]).add(r[1]);
            left[r[1]]++;
        }
        var ready = new ArrayDeque<Integer>();
        for (int i = 1; i <= n; i++) {
            if (⟦left[i] == 0⟧) ready.add(i);
        }
        while (!ready.isEmpty()) {
            int now = ready.poll();
            int end = ⟦start[now] + time[now - 1]⟧;
            answer = Math.max(answer, end);
            for (int next : after.get(now)) {
                start[next] = ⟦Math.max(start[next], end)⟧; // 가장 늦게 끝나는 앞일을 기다린다
                if (⟦--left[next] == 0⟧) ready.add(next);
            }
        }
        return answer;
        // <end>
    }

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        int n = Integer.parseInt(in.nextToken());
        int m = Integer.parseInt(in.nextToken());
        int[] time = new int[n];
        for (int i = 0; i < n; i++) time[i] = Integer.parseInt(in.nextToken());
        int[][] rules = new int[m][2];
        for (int[] row : rules) {
            for (int i = 0; i < 2; i++) row[i] = Integer.parseInt(in.nextToken());
        }
        System.out.println(finishTime(time, rules));
    }
}
