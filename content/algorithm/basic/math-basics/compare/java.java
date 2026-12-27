import java.util.*;

public class Main {
    static List<Integer> primeFactors(int n) {
        List<Integer> factors = new ArrayList<>();
        for (int p = 2; p * p <= n; p++) { // √n까지만 본다
            while (n % p == 0) { // 나누어떨어지는 동안 계속 나눈다
                factors.add(p);
                n /= p;
            }
        }
        if (n > 1) factors.add(n); // 남은 수도 소수다
        return factors;
    }

    public static void main(String[] args) {
        int n = 360;
        var out = new StringJoiner(" ");
        for (int x : primeFactors(n)) out.add(String.valueOf(x));
        System.out.println(out);
    }
}
