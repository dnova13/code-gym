import java.util.List;

public class Main {
    public static void main(String[] args) {
        System.out.println(7 / 2 + " " + 7 / 2.0 + " " + 7 % 3 + " " + Math.floorMod(-7, 3));
        System.out.println(Math.pow(2, 3));

        List<Integer> a = List.of(1, 2), b = List.of(1, 2);
        System.out.println(a.equals(b) + " " + (a == b)); // 내용 비교, 같은 객체인지

        int n = 5;
        System.out.println(n % 2 == 0 ? "짝수" : "홀수");
        System.out.println(n >= 1 && n <= 10);
        System.out.println(5 & 3); // 비트 계산: 1
    }
}
