import java.util.*;

public class Main {
    // <solve> static int countWalks(List<String> grid) {
    // <solve>     return -1;
    // <solve> }
    /** (y, x)에 서서 left칸이 남았을 때의 방법 수 */
    static int walk(char[][] map, int y, int x, int left) {
        if (y < 0 || y >= map.length || x < 0 || x >= map[0].length || map[y][x] != '.') return 0;
        if (⟦left == 1⟧) return 1; // 마지막 칸에 섰다
        map[y][x] = ⟦'#'⟧; // 밟은 칸을 막고
        int ways = walk(map, y + 1, x, left - 1) + walk(map, y - 1, x, left - 1)
            + walk(map, y, x + 1, left - 1) + walk(map, y, x - 1, left - 1);
        map[y][x] = ⟦'.'⟧; // 돌아가기 전에 되돌린다
        return ways;
    }

    static int countWalks(List<String> grid) {
        char[][] map = grid.stream().map(String::toCharArray).toArray(char[][]::new);
        int empty = (int) String.join("", grid).chars().filter(c -> c == '.').count();
        return walk(map, 0, 0, ⟦empty⟧);
    }
    // <end>

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        int h = Integer.parseInt(in.nextToken());
        int w = Integer.parseInt(in.nextToken());
        List<String> grid = new ArrayList<>();
        for (int i = 0; i < h; i++) grid.add(in.nextToken());
        System.out.println(countWalks(grid));
    }
}
