import java.util.*;

public class Main {
    static int minSemesters(int n, int[][] rules) {
        // <solve> return -1;
        List<List<Integer>> waiting = new ArrayList<>();
        for (int i = 0; i < n; i++) waiting.add(new ArrayList<>());
        int[] left = new int[n]; // 앞에 남은 과목 수
        for (int[] rule : rules) {
            waiting.get(rule[0]).add(⟦rule[1]⟧);
            left[⟦rule[1]⟧]++;
        }
        List<Integer> now = new ArrayList<>(); // 이번 학기에 듣는 과목
        for (int i = 0; i < n; i++) if (⟦left[i] == 0⟧) now.add(i);
        int count = 0, done = 0;
        while (!now.isEmpty()) {
            count++;
            done += ⟦now.size()⟧;
            List<Integer> next = new ArrayList<>();
            for (int at : now) {
                for (int b : waiting.get(at)) if (⟦--left[b] == 0⟧) next.add(b);
            }
            now = ⟦next⟧;
        }
        return ⟦done == n⟧ ? count : -1;
        // <end>
    }

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        int n = Integer.parseInt(in.nextToken());
        int m = Integer.parseInt(in.nextToken());
        int[][] rules = new int[m][2];
        for (int[] row : rules) {
            for (int i = 0; i < 2; i++) row[i] = Integer.parseInt(in.nextToken());
        }
        System.out.println(minSemesters(n, rules));
    }
}
