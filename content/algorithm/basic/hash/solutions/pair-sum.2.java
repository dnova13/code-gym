        // 먼저 전부 세어 두고 짝을 더한다. 짝마다 두 번 세므로 반으로 나눈다
        Map<Integer, Integer> counts = new HashMap<>();
        for (int x : a) counts.merge(x, 1, Integer::sum);
        long pairs = 0;
        for (int x : a) {
            pairs += counts.getOrDefault(target - x, 0);
            if (x * 2 == target) pairs--; // 자기 자신은 짝이 아니다
        }
        return pairs / 2;
