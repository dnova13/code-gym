import java.util.*;

public class Main {
    static long meetAgain(int a, int b) {
        // <solve> return -1;
        int x = a, y = b;
        while (⟦y != 0⟧) { // 나머지가 0이 될 때까지
            int rest = ⟦x % y⟧;
            x = y;
            y = rest;
        }
        return (⟦long⟧) (a / x) * b; // x가 최대공약수. 곱하기 전에 long으로 바꾼다
        // <end>
    }

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        int a = Integer.parseInt(in.nextToken());
        int b = Integer.parseInt(in.nextToken());
        System.out.println(meetAgain(a, b));
    }
}
