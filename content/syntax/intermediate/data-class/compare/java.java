import java.util.*;

public class Main {
    record User(String name, int age) {
        User { // 짧은 생성자: 검사만 적는다
            if (age < 0) throw new IllegalArgumentException("나이가 잘못됐습니다");
        }

        User withAge(int age) { return new User(name, age); } // copy가 없어서 직접 만든다
    }

    public static void main(String[] args) {
        User a = new User("kim", 20);
        System.out.println(a);                             // toString
        System.out.println(a.equals(new User("kim", 20))); // 내용으로 비교
        System.out.println(a.withAge(21).age());           // getAge가 아니라 age()

        Object o = a;
        if (o instanceof User(String name, int age)) {     // 분해
            System.out.println(name + " " + age);
        }
        System.out.println(new HashSet<>(List.of(a, new User("lee", 20))).contains(new User("kim", 20)));
    }
}
