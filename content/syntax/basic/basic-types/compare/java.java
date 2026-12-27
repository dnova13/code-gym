public class Main {
    public static void main(String[] args) {
        int i = 2_000_000_000;       // 약 ±21억
        long big = 9_000_000_000L;   // 64비트, 뒤에 L
        double d = 0.1 + 0.2;
        boolean ok = i > 0;
        char ch = 'A';               // 글자 하나는 작은따옴표
        String s = "안녕";

        System.out.println(i + " " + big + " " + ok + " " + ch + " " + s + " " + s.length());
        System.out.println(d == 0.3); // 실수는 오차가 있다: false
        System.out.println(Integer.MAX_VALUE);
    }
}
