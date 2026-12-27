        // 스택으로 이어진 사람을 따라가며 반대 팀에 넣는다
        List<List<Integer>> near = new ArrayList<>();
        for (int i = 0; i < n; i++) near.add(new ArrayList<>());
        for (int[] e : edges) {
            near.get(e[0]).add(e[1]);
            near.get(e[1]).add(e[0]);
        }
        int[] team = new int[n];
        Deque<Integer> stack = new ArrayDeque<>();
        for (int start = 0; start < n; start++) {
            if (team[start] != 0) continue;
            team[start] = 1;
            stack.push(start);
            while (!stack.isEmpty()) {
                int at = stack.pop();
                for (int to : near.get(at)) {
                    if (team[to] == team[at]) return false;
                    if (team[to] != 0) continue;
                    team[to] = -team[at];
                    stack.push(to);
                }
            }
        }
        return true;
