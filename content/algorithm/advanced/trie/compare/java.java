import java.util.*;

public class Main {
    static class Node {
        final Map<Character, Node> next = new HashMap<>();
        boolean end; // 단어가 여기서 끝나나
    }

    static List<Integer> hasWords(List<String> words, List<String> asked) {
        Node root = new Node();
        for (String word : words) { // 넣기: 없으면 만들며 내려간다
            Node node = root;
            for (char c : word.toCharArray()) node = node.next.computeIfAbsent(c, key -> new Node());
            node.end = true;
        }
        List<Integer> found = new ArrayList<>();
        for (String word : asked) { // 찾기: 만들지 않고 내려간다
            Node node = root;
            for (int i = 0; i < word.length() && node != null; i++) node = node.next.get(word.charAt(i));
            found.add(node != null && node.end ? 1 : 0);
        }
        return found;
    }

    public static void main(String[] args) {
        System.out.println(hasWords(List.of("to", "tea", "ten"), List.of("tea", "te", "tent")));
    }
}
