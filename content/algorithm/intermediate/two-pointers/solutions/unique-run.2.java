        // 구간에 든 글자를 집합에 담고, 겹치면 왼쪽부터 뺀다
        Set<Character> seen = new HashSet<>();
        int l = 0, best = 0;
        for (int r = 0; r < s.length(); r++) {
            while (seen.contains(s.charAt(r))) seen.remove(s.charAt(l++));
            seen.add(s.charAt(r));
            best = Math.max(best, r - l + 1);
        }
        return best;
