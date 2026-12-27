import java.util.*;

public class Main {
    static void pick(int start, int n, int k, Deque<Integer> picked, List<String> out) {
        if (picked.size() == k) {
            var text = new StringBuilder();
            for (int x : picked) text.append(x);
            out.add(text.toString());
            return;
        }
        for (int x = start; x <= n; x++) {
            picked.addLast(x); // 넣기
            pick(x + 1, n, k, picked, out); // 뒤에 있는 것만 후보로
            picked.removeLast(); // 되돌리기
        }
    }

    static List<String> combinations(int n, int k) {
        List<String> out = new ArrayList<>();
        pick(1, n, k, new ArrayDeque<>(), out);
        return out;
    }

    public static void main(String[] args) {
        System.out.println(combinations(4, 2));
    }
}
