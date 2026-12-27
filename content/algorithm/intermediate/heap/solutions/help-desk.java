import java.io.*;
import java.util.*;

public class Main {
    record Ticket(int priority, int id) {}

    public static void main(String[] args) throws IOException {
        var in = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(in.readLine().trim());
        // <solve>
        var waiting = new PriorityQueue<Ticket>(
            Comparator.comparingInt(Ticket::priority).⟦reversed⟧().⟦thenComparingInt⟧(Ticket::id));
        int lastId = 0;
        var out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            String[] event = in.readLine().trim().split(" ");
            if (event[0].equals("1")) {
                waiting.add(new Ticket(Integer.parseInt(event[1]), ++lastId));
            } else {
                Ticket next = waiting.poll();
                out.append(next == null ? ⟦0⟧ : next.id()).append('\n');
            }
        }
        System.out.print(out);
        // <end>
    }
}
