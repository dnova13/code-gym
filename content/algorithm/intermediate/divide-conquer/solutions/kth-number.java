import java.util.*;

public class Main {
    static int kthNumber(int k, int[] a) {
        // <solve> return -1;
        int left = 0, right = a.length - 1, target = ⟦k - 1⟧; // 0부터 세는 자리
        while (left < right) {
            int pivot = a[(left + right) >>> 1], i = left, j = right;
            while (i <= j) { // 기준보다 작은 것은 왼쪽, 큰 것은 오른쪽으로
                while (a[i] < pivot) i++;
                while (⟦a[j] > pivot⟧) j--;
                if (i <= j) {
                    int tmp = a[i];
                    a[i++] = a[j];
                    a[j--] = tmp;
                }
            }
            if (target <= j) ⟦right = j⟧; // 답이 있는 쪽만 남긴다
            else if (target >= i) ⟦left = i⟧;
            else break; // 기준과 같은 값들 사이
        }
        return a[target];
        // <end>
    }

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        int n = Integer.parseInt(in.nextToken());
        int k = Integer.parseInt(in.nextToken());
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = Integer.parseInt(in.nextToken());
        System.out.println(kthNumber(k, a));
    }
}
