import java.util.function.*;

public class Main {
    static final class Texts { // 확장 함수가 없어서 도우미 클래스를 만든다
        static String shout(String s) { return s.toUpperCase() + "!"; }
    }

    interface Notifier { void send(String text); }

    record Prefixed(String prefix, Notifier inner) implements Notifier { // 감싸는 클래스
        @Override public void send(String text) { inner.send(prefix + text); }
    }

    static <T> T logged(String name, Supplier<T> block) { // 앞뒤에 일을 더한다
        System.out.println(name + " 시작");
        T result = block.get();
        System.out.println(name + " 끝: " + result);
        return result;
    }

    public static void main(String[] args) {
        System.out.println(Texts.shout("hi"));
        logged("계산", () -> 1 + 2);
        Notifier n = new Prefixed("[앱] ", new Prefixed("(중요) ", System.out::println));
        n.send("안녕");
    }
}
