import java.util.*;

public class Main {
    static int[] insertionSort(int[] a) {
        for (int i = 1; i < a.length; i++) {
            int x = a[i], j = i - 1; // x: 끼울 값
            while (j >= 0 && a[j] > x) { // 큰 것들을 뒤로 민다
                a[j + 1] = a[j];
                j--;
            }
            a[j + 1] = x;
        }
        return a;
    }

    public static void main(String[] args) {
        System.out.println(Arrays.toString(insertionSort(new int[]{5, 2, 8, 1})));
    }
}
