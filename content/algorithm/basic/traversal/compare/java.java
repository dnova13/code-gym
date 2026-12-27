import java.util.*;

public class Main {
    static boolean isPalindrome(String s) {
        int l = 0, r = s.length() - 1;
        while (l < r) { // 양쪽 끝에서 가운데로
            if (s.charAt(l++) != s.charAt(r--)) return false;
        }
        return true;
    }

    public static void main(String[] args) {
        System.out.println(isPalindrome("racecar") ? "yes" : "no");
        System.out.println(isPalindrome("abca") ? "yes" : "no");
    }
}
