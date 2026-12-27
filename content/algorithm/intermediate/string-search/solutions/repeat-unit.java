import java.util.*;

public class Main {
    static int unitLength(String s) {
        // <solve> return -1;
        int n = s.length(), k = 0;
        int[] fail = new int[n]; // fail[i]: s[0..i]에서 앞과 뒤가 같은 가장 긴 길이
        for (int i = 1; i < n; i++) {
            while (k > 0 && ⟦s.charAt(i) != s.charAt(k)⟧) k = ⟦fail[k - 1]⟧;
            if (s.charAt(i) == s.charAt(k)) k++;
            fail[i] = ⟦k⟧;
        }
        int unit = ⟦n - k⟧; // 이만큼 밀면 자기 자신과 겹친다
        return ⟦n % unit⟧ == 0 ? unit : n; // 딱 나누어떨어져야 되풀이다
        // <end>
    }

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        String s = in.nextToken();
        System.out.println(unitLength(s));
    }
}
