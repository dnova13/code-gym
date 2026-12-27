import java.io.*;
import java.util.*;

public class Main {
    static List<Integer> topK(int[] nums, int k) {
        // <solve> return List.of();
        var heap = new PriorityQueue<Integer>();
        for (int n : nums) {
            heap.⟦add⟧(n);
            if (heap.size() > ⟦k⟧) heap.⟦poll⟧();
        }
        var result = new ArrayList<Integer>();
        while (!heap.isEmpty()) result.add(heap.poll());
        Collections.reverse(result);
        return result;
        // <end>
    }

    public static void main(String[] args) throws IOException {
        var in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int n = (int) in.nval;
        in.nextToken();
        int k = (int) in.nval;
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) {
            in.nextToken();
            nums[i] = (int) in.nval;
        }
        var out = new StringJoiner(" ");
        for (int x : topK(nums, k)) out.add(String.valueOf(x));
        System.out.println(out);
    }
}
