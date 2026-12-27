import java.util.*;

public class Main {
    static int[] mergeSort(int[] a) {
        if (a.length <= 1) return a;
        int mid = a.length / 2;
        int[] left = mergeSort(Arrays.copyOfRange(a, 0, mid)); // 나눠서 풀기
        int[] right = mergeSort(Arrays.copyOfRange(a, mid, a.length));
        int[] out = new int[a.length];
        for (int i = 0, j = 0, k = 0; k < out.length; k++) { // 합치기: 맨 앞끼리 비교해 작은 것부터
            boolean useLeft = j == right.length || (i < left.length && left[i] <= right[j]);
            out[k] = useLeft ? left[i++] : right[j++];
        }
        return out;
    }

    public static void main(String[] args) {
        System.out.println(Arrays.toString(mergeSort(new int[]{5, 2, 8, 1, 6})));
    }
}
