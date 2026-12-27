import java.util.*;
import java.util.stream.*;

public class Main {
    record User(String name, int age) {}

    public static void main(String[] args) {
        List<User> users = List.of(new User("kim", 20), new User("lee", 15), new User("park", 32));

        System.out.println(users.stream().map(User::name).toList());
        System.out.println(users.stream().filter(u -> u.age() >= 19).map(User::name).toList());
        System.out.println(users.stream().mapToInt(User::age).sum());
        System.out.println(users.stream().max(Comparator.comparing(User::age)).get().name());
        System.out.println(users.stream().map(User::age).sorted().toList());
        System.out.println(users.stream()
                .collect(Collectors.partitioningBy(u -> u.age() >= 19, Collectors.counting())));
        System.out.println(users.stream().anyMatch(u -> u.age() > 30));
        System.out.println(users.stream().map(User::name).collect(Collectors.joining("/")));
    }
}
