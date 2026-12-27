import java.util.*;

public class Main {
    // <solve> static int typingCost(List<String> words) {
    // <solve>     return -1;
    // <solve> }
    static class Node {
        final Node[] next = new Node[26];
        int passed; // 이 노드를 지나간 단어 수
    }

    static int typingCost(List<String> words) {
        Node root = new Node();
        for (String word : words) {
            Node node = root;
            for (char c : word.toCharArray()) {
                if (⟦node.next[c - 'a'] == null⟧) node.next[c - 'a'] = new Node();
                node = node.next[c - 'a'];
                ⟦node.passed++⟧;
            }
        }
        int total = 0;
        for (String word : words) {
            Node node = root;
            for (char c : word.toCharArray()) {
                node = ⟦node.next[c - 'a']⟧;
                ⟦total++⟧;
                if (⟦node.passed == 1⟧) break; // 여기서부터는 나 혼자다
            }
        }
        return total;
    }
    // <end>

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        int n = Integer.parseInt(in.nextToken());
        List<String> words = new ArrayList<>();
        for (int i = 0; i < n; i++) words.add(in.nextToken());
        System.out.println(typingCost(words));
    }
}
