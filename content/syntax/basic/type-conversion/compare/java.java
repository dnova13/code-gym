public class Main {
    public static void main(String[] args) {
        int n = Integer.parseInt("42");   // 문자열 → 정수
        double d = n;                     // 넓은 타입으로는 자동 변환
        int cut = (int) 3.9;              // 좁은 타입은 캐스팅, 소수점 버림
        String s = String.valueOf(n);     // 정수 → 문자열

        Object any = "hello";
        if (any instanceof String text) { // 검사와 캐스팅을 한 번에
            System.out.println(text.length());
        }
        System.out.println(n + " " + d + " " + cut + " " + s);
    }
}
