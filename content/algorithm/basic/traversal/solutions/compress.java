import java.util.*;

public class Main {
    static String compress(String s) {
        // <solve> return "";
        var out = new StringBuilder();
        for (int i = 0; i < s.length(); ) {
            int j = i;
            while (⟦j < s.length() && s.charAt(j) == s.charAt(i)⟧) j++;
            out.append(s.charAt(i));
            if (⟦j - i⟧ > 1) out.append(j - i);
            ⟦i = j⟧;
        }
        return out.toString();
        // <end>
    }

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        String s = in.nextToken();
        System.out.println(compress(s));
    }
}
