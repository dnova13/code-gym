import java.io.*;
import java.util.*;

public class Main {
    /** 하루 최대 limit쪽일 때 걸리는 날짜 */
    static int daysNeeded(int[] pages, int limit) {
        int days = 1, today = 0;
        for (int p : pages) {
            if (today + p > limit) {
                days++;
                today = 0;
            }
            today += p;
        }
        return days;
    }

    static int smallestLimit(int[] pages, int d) {
        // <solve> return 0;
        int lo = ⟦Arrays.stream(pages).max().getAsInt()⟧;
        int hi = Arrays.stream(pages).sum();
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (⟦daysNeeded(pages, mid) <= d⟧) hi = mid;
            else lo = ⟦mid + 1⟧;
        }
        return lo;
        // <end>
    }

    public static void main(String[] args) throws IOException {
        var in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int n = (int) in.nval;
        in.nextToken();
        int d = (int) in.nval;
        int[] pages = new int[n];
        for (int i = 0; i < n; i++) {
            in.nextToken();
            pages[i] = (int) in.nval;
        }
        System.out.println(smallestLimit(pages, d));
    }
}
