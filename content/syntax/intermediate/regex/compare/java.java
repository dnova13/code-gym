import java.util.regex.*;

public class Main {
    public static void main(String[] args) {
        String text = "사과 3개, 배 12개";
        Pattern number = Pattern.compile("\\d+"); // \를 두 번 적는다

        System.out.println(number.matcher(text).find()); // 일부라도 있나
        System.out.println("12".matches("\\d+"));        // 전체가 맞나
        System.out.println(number.matcher(text).results().map(MatchResult::group).toList());
        System.out.println(text.replaceAll("\\d+", "N"));

        Matcher m = Pattern.compile("(\\S+) (\\d+)개").matcher(text);
        if (m.find()) System.out.println(m.group(1) + "=" + m.group(2)); // 묶음 꺼내기
        System.out.println(String.join("|", "a1b22c".split("\\d+")));
    }
}
