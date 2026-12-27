        // 0에서 가까운 순서로 늘어놓으면 답은 이웃한 두 수다
        List<Integer> sorted = new ArrayList<>();
        for (int x : a) sorted.add(x);
        sorted.sort(Comparator.comparingInt(Math::abs));
        int best = Integer.MAX_VALUE;
        for (int i = 1; i < sorted.size(); i++) {
            best = Math.min(best, Math.abs(sorted.get(i - 1) + sorted.get(i)));
        }
        return best;
