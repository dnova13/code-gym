import java.util.*;

public class Main {
    record User(String name, String city) {}

    static Optional<User> find(int id) { // 없을 수 있음을 타입으로 알린다
        return switch (id) {
            case 1 -> Optional.of(new User("kim", "서울"));
            case 2 -> Optional.of(new User("lee", null));
            default -> Optional.empty();
        };
    }

    public static void main(String[] args) {
        for (int id = 1; id <= 3; id++) {
            String city = find(id).map(User::city).orElse("모름"); // 중간에 null이어도 안전
            System.out.println(id + " " + city);
        }

        find(1).ifPresent(u -> System.out.println(u.name()));

        String nickname = null;
        System.out.println(Objects.requireNonNullElse(nickname, "손님"));
    }
}
