import java.util.*;

public class Main {
    static int countDivisors(long x) {
        // <solve> return -1;
        int count = 0;
        for (long d = 1; ⟦d * d <= x⟧; d++) {
            if (x % d == 0) {
                count += ⟦d * d == x⟧ ? 1 : ⟦2⟧;
            }
        }
        return count;
        // <end>
    }

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        long x = Long.parseLong(in.nextToken());
        System.out.println(countDivisors(x));
    }
}
