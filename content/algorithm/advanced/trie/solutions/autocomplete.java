import java.util.*;

public class Main {
    // <solve> static List<Integer> countPrefixes(List<String> words, List<String> asked) {
    // <solve>     return List.of();
    // <solve> }
    static class Node {
        final Node[] next = new Node[26];
        int count; // 여기를 지나간 단어의 수
    }

    static List<Integer> countPrefixes(List<String> words, List<String> asked) {
        Node root = new Node();
        for (String word : words) {
            Node node = root;
            for (char c : word.toCharArray()) {
                if (node.next[c - 'a'] == null) node.next[c - 'a'] = ⟦new Node()⟧;
                node = ⟦node.next[c - 'a']⟧;
                ⟦node.count++⟧;
            }
        }
        List<Integer> out = new ArrayList<>();
        for (String prefix : asked) {
            Node node = root;
            for (int i = 0; i < prefix.length() && ⟦node != null⟧; i++) node = node.next[prefix.charAt(i) - 'a'];
            out.add(node == null ? ⟦0⟧ : node.count);
        }
        return out;
    }
    // <end>

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        int n = Integer.parseInt(in.nextToken());
        int q = Integer.parseInt(in.nextToken());
        List<String> words = new ArrayList<>();
        for (int i = 0; i < n; i++) words.add(in.nextToken());
        List<String> asked = new ArrayList<>();
        for (int i = 0; i < q; i++) asked.add(in.nextToken());
        var out = new StringJoiner("\n");
        for (var x : countPrefixes(words, asked)) out.add(String.valueOf(x));
        System.out.println(out);
    }
}
