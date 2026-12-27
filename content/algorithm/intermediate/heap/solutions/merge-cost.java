import java.util.*;

public class Main {
    static long mergeCost(List<Long> sizes) {
        // <solve> return -1;
        var heap = new PriorityQueue<>(sizes);
        long cost = 0;
        while (heap.size() > ⟦1⟧) {
            long sum = heap.poll() + heap.poll();
            cost += sum;
            ⟦heap.add(sum)⟧;
        }
        return cost;
        // <end>
    }

    public static void main(String[] args) {
        var in = new Scanner(System.in);
        int n = in.nextInt();
        var sizes = new ArrayList<Long>();
        for (int i = 0; i < n; i++) sizes.add(in.nextLong());
        System.out.println(mergeCost(sizes));
    }
}
