import java.util.*;

public class Main {
    // <solve> static long countInversions(int[] a) {
    // <solve>     return -1;
    // <solve> }
    static long sort(int[] a, int[] temp, int from, int to) { // from 이상 to 미만을 정렬하고 뒤바뀐 짝을 센다
        if (to - from <= 1) return ⟦0⟧;
        int mid = (from + to) / 2;
        long count = sort(a, temp, from, mid) + ⟦sort(a, temp, mid, to)⟧;
        for (int i = from, j = mid, k = from; k < to; k++) {
            if (j == to || (i < mid && ⟦a[i] <= a[j]⟧)) temp[k] = a[i++];
            else {
                temp[k] = a[j++];
                count += ⟦mid - i⟧; // 왼쪽에 남은 것이 모두 더 크다
            }
        }
        System.arraycopy(temp, from, a, from, to - from);
        return count;
    }

    static long countInversions(int[] a) {
        return sort(a, new int[a.length], 0, a.length);
    }
    // <end>

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        int n = Integer.parseInt(in.nextToken());
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = Integer.parseInt(in.nextToken());
        System.out.println(countInversions(a));
    }
}
