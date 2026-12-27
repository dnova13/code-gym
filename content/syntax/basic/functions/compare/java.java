public class Main {
    static int add(int a, int b) {
        return a + b;
    }

    // 기본값이 없어서 이름이 같은 메서드를 하나 더 만든다 (오버로딩)
    static String greet(String name) {
        return greet(name, "안녕");
    }

    static String greet(String name, String prefix) {
        return prefix + ", " + name;
    }

    static int sum(int... nums) {
        int total = 0;
        for (int n : nums) total += n;
        return total;
    }

    record MinMax(int min, int max) {} // 여러 값은 record로 묶는다

    static MinMax minMax(int a, int b) {
        return new MinMax(Math.min(a, b), Math.max(a, b));
    }

    public static void main(String[] args) {
        System.out.println(add(2, 3) + " " + sum(1, 2, 3));
        System.out.println(greet("kim") + " / " + greet("lee", "반가워"));
        MinMax result = minMax(5, 2);
        System.out.println(result.min() + " " + result.max());
    }
}
