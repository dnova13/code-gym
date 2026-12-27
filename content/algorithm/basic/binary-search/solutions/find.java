import java.io.*;
import java.util.*;

public class Main {
    static int find(int[] nums, int target) {
        // <solve> return -1;
        int lo = 0, hi = nums.length - 1;
        while (⟦lo <= hi⟧) {
            int mid = lo + (hi - lo) / 2;
            if (nums[mid] == target) return mid;
            if (nums[mid] < target) lo = ⟦mid + 1⟧;
            else hi = ⟦mid - 1⟧;
        }
        return -1;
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
            out.append(find(nums, (int) in.nval)).append('\n');
        }
        System.out.print(out);
    }
}
