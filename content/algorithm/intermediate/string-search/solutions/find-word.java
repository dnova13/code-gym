import java.util.*;

public class Main {
    /** fail[i]: s[0..i]에서 앞과 뒤가 같은 가장 긴 길이 */
    static int[] failTable(String s) {
        int[] fail = new int[s.length()];
        for (int i = 1, k = 0; i < s.length(); i++) {
            while (k > 0 && s.charAt(i) != s.charAt(k)) k = fail[k - 1];
            if (s.charAt(i) == s.charAt(k)) k++;
            fail[i] = k;
        }
        return fail;
    }

    static int countWord(String text, String word) {
        // <solve> return -1;
        int[] fail = failTable(word);
        int k = 0, count = 0; // k: 지금까지 맞은 글자 수
        for (char c : text.toCharArray()) {
            while (k > 0 && ⟦c != word.charAt(k)⟧) k = ⟦fail[k - 1]⟧; // text는 되돌아가지 않고 word만 당긴다
            if (c == word.charAt(k)) k++;
            if (⟦k == word.length()⟧) {
                count++;
                k = ⟦fail[k - 1]⟧; // 겹쳐서 나오는 것도 찾으려고 이어 간다
            }
        }
        return count;
        // <end>
    }

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        String text = in.nextToken();
        String word = in.nextToken();
        System.out.println(countWord(text, word));
    }
}
