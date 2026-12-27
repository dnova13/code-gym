import java.util.*;

public class Main {
    static int countGroups(List<String> words) {
        // <solve> return -1;
        Set<String> keys = new ⟦HashSet⟧<>();
        for (String w : words) {
            char[] letters = w.toCharArray();
            Arrays.⟦sort⟧(letters);
            keys.add(⟦new String(letters)⟧);
        }
        return keys.size();
        // <end>
    }

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        int n = Integer.parseInt(in.nextToken());
        List<String> words = new ArrayList<>();
        for (int i = 0; i < n; i++) words.add(in.nextToken());
        System.out.println(countGroups(words));
    }
}
