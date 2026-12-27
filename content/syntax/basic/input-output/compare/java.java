import java.io.*;

public class Main {
    public static void main(String[] args) throws IOException {
        System.out.print("한 줄에 ");
        System.out.println("이어서");
        System.out.printf("%5d|%05d|%.2f|%-5s|%n", 42, 42, 3.14159, "kim");

        BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
        String line = reader.readLine(); // 입력이 끝나면 null
        System.out.println("읽은 줄: " + (line == null ? "(입력 없음)" : line));

        // 나머지를 끝까지 읽기
        System.out.println(reader.lines().count());
    }
}
