import java.lang.reflect.*;

public class Main {
    static class User {
        private String name = "모카";

        public String greet(String word) {
            return word + ", " + name;
        }
    }

    public static void main(String[] args) throws Exception {
        Class<?> type = User.class;
        Object user = type.getDeclaredConstructor().newInstance();  // new User()

        Method greet = type.getMethod("greet", String.class);
        System.out.println(greet.invoke(user, "안녕"));             // user.greet("안녕")

        Field name = type.getDeclaredField("name");
        name.setAccessible(true);                                   // private 열기
        name.set(user, "라떼");
        System.out.println(name.get(user));
    }
}
