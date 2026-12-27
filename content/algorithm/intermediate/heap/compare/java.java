import java.util.*;

public class Main {
    record Task(String name, int priority) {}

    public static void main(String[] args) {
        var heap = new PriorityQueue<>(List.of(5, 1, 3));
        heap.add(2);
        System.out.println(heap.peek());   // 보기만
        System.out.println(heap.poll());   // 꺼내기

        var tasks = new PriorityQueue<Task>(Comparator.comparingInt(Task::priority).reversed());
        tasks.add(new Task("청소", 1));
        tasks.add(new Task("마감", 9));
        System.out.println(tasks.poll().name());
    }
}
