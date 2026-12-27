public class Main {
    public static void main(String[] args) {
        int score = 85;
        String grade;
        if (score >= 90) {
            grade = "A";
        } else if (score >= 80) {
            grade = "B";
        } else {
            grade = "C";
        }
        System.out.println(grade);

        String day = "토";
        String kind = switch (day) { // 화살표 문법은 break가 필요 없다
            case "토", "일" -> "주말";
            default -> "평일";
        };
        System.out.println(kind);
    }
}
