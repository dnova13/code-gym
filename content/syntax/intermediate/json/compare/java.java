import java.util.*;
import java.util.stream.Collectors;

public class Main {
    // 실제 일에서는 Jackson이나 Gson 같은 라이브러리를 쓴다
    static String quote(String s) {
        return "\"" + s.replace("\\", "\\\\").replace("\"", "\\\"").replace("\n", "\\n") + "\"";
    }

    static String toJson(Object value) {
        return switch (value) {
            case null -> "null";
            case String s -> quote(s);
            case List<?> list -> list.stream().map(Main::toJson).collect(Collectors.joining(",", "[", "]"));
            case Map<?, ?> map -> map.entrySet().stream()
                .map(e -> quote(e.getKey().toString()) + ":" + toJson(e.getValue()))
                .collect(Collectors.joining(",", "{", "}"));
            default -> value.toString(); // 숫자와 참·거짓
        };
    }

    public static void main(String[] args) {
        var user = new LinkedHashMap<String, Object>(); // 넣은 순서를 지킨다
        user.put("name", "kim");
        user.put("age", 20);
        user.put("tags", List.of("a", "b"));
        user.put("memo", null);
        System.out.println(toJson(user));
        System.out.println(toJson("그가 \"안녕\"이라고"));
    }
}
