import java.lang.annotation.*;
import java.lang.reflect.*;

public class Main {
    @Retention(RetentionPolicy.RUNTIME) // 실행할 때 읽으려면 꼭 필요하다
    @Target(ElementType.FIELD)
    @interface Column {
        String value() default "";
        boolean hidden() default false;
    }

    @Retention(RetentionPolicy.RUNTIME)
    @Target(ElementType.METHOD)
    @interface Test {}

    static class User {
        @Column("user_name") String name = "kim";
        @Column int age = 20;
        @Column(hidden = true) String password = "비밀";
        String memo = "이름표 없음";
    }

    static class UserTest {
        @Test public void adds() { if (1 + 1 != 2) throw new AssertionError(); }
        public void helper() {}
    }

    public static void main(String[] args) throws Exception {
        User user = new User();
        for (Field f : User.class.getDeclaredFields()) {
            Column c = f.getAnnotation(Column.class);
            if (c == null || c.hidden()) continue;
            String column = c.value().isEmpty() ? f.getName() : c.value();
            System.out.println(column + " = " + f.get(user));
        }

        for (Method m : UserTest.class.getDeclaredMethods()) { // 작은 테스트 도구
            if (!m.isAnnotationPresent(Test.class)) continue;
            m.invoke(new UserTest());
            System.out.println(m.getName() + " 통과");
        }
    }
}
