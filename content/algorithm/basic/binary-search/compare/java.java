import java.util.*;

public class Main {
    public static void main(String[] args) {
        int[] nums = {1, 3, 5, 7};
        System.out.println(Arrays.binarySearch(nums, 5));  // 위치
        int i = Arrays.binarySearch(nums, 4);              // 없으면 음수
        System.out.println(-(i + 1));                      // 들어갈 위치
    }
}
