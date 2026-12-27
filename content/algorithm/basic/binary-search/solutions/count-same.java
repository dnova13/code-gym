import java.io.*;
import java.util.*;

public class Main {
    /** target 이상이 처음 나오는 위치 */
    static int lowerBound(int[] nums, int target) {
        // <solve> return 0;
        int lo = 0, hi = nums.length;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (⟦nums[mid] < target⟧) lo = mid + 1;
            else hi = ⟦mid⟧;
        }
        return lo;
        // <end>
    }

    public static void main(String[] args) throws IOException {
        var in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int n = (int) in.nval;
        in.nextToken();
        int q = (int) in.nval;
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) {
            in.nextToken();
            nums[i] = (int) in.nval;
        }
        var out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            in.nextToken();
            int x = (int) in.nval;
            out.append(lowerBound(nums, ⟦x + 1⟧) - lowerBound(nums, x)).append('\n');
        }
        System.out.print(out);
    }
}
