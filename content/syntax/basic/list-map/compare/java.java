import java.util.*;

public class Main {
    public static void main(String[] args) {
        List<Integer> nums = new ArrayList<>(List.of(3, 1));
        nums.add(2);
        Collections.sort(nums);
        System.out.println(nums + " " + nums.get(0) + " " + nums.size() + " " + nums.contains(2));

        Map<String, Integer> ages = new LinkedHashMap<>(); // 넣은 순서를 지킨다
        ages.put("kim", 20);
        ages.put("lee", 30);
        System.out.println(ages.get("kim") + " " + ages.get("park") + " " + ages.getOrDefault("park", 0));

        for (var e : ages.entrySet()) System.out.println(e.getKey() + " " + e.getValue());

        Map<Character, Integer> count = new TreeMap<>();
        for (char ch : "hello".toCharArray()) count.merge(ch, 1, Integer::sum); // 개수 세기
        System.out.println(count);
    }
}
