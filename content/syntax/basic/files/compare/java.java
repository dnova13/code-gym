import java.io.IOException;
import java.nio.file.*;

public class Main {
    public static void main(String[] args) throws IOException {
        Path file = Path.of("memo.txt");
        Files.writeString(file, "우유\n빵\n"); // 새로 쓰기. 있던 내용은 지워진다
        Files.writeString(file, "사과\n", StandardOpenOption.APPEND);

        System.out.print(Files.readString(file));
        try (var lines = Files.lines(file)) { // 한 줄씩. 끝나면 저절로 닫힌다
            lines.forEach(line -> System.out.println("- " + line));
        }

        System.out.println(Files.exists(Path.of("none.txt")));
        Files.delete(file);
    }
}
