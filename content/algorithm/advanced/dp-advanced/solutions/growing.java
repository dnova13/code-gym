import java.util.*;

public class Main {
    static int longestGrowth(int[] a) {
        // <solve> return -1;
        int[] tail = new int[a.length]; // tail[k]: 길이 k+1로 고른 것들의 끝값 중 가장 작은 값
        int size = 0;
        for (int x : a) {
            int at = Arrays.⟦binarySearch⟧(tail, 0, size, x);
            if (at < 0) at = ⟦-at - 1⟧; // 없으면 들어갈 자리를 거꾸로 적어 돌려준다
            tail[at] = ⟦x⟧; // 끝값을 더 작게 바꾸거나, 맨 뒤에 붙인다
            if (⟦at == size⟧) size++;
        }
        return size;
        // <end>
    }

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        int n = Integer.parseInt(in.nextToken());
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = Integer.parseInt(in.nextToken());
        System.out.println(longestGrowth(a));
    }
}
