import java.util.*;

public class Main {
    static boolean isPrime(int x) {
        if (x < 2) return false;
        for (int d = 2; (long) d * d <= x; d++) { // √x까지만 보면 된다
            if (x % d == 0) return false;
        }
        return true;
    }

    public static void main(String[] args) {
        System.out.println(isPrime(97) ? "yes" : "no");
        System.out.println(isPrime(91) ? "yes" : "no");
    }
}
