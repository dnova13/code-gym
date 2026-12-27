        // 정렬해서 앞의 날과 이어지는지 본다
        Arrays.sort(days);
        int best = 1, length = 1;
        for (int i = 1; i < days.length; i++) {
            if (days[i] == days[i - 1]) continue;
            length = days[i] == days[i - 1] + 1 ? length + 1 : 1;
            best = Math.max(best, length);
        }
        return best;
