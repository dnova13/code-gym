        // times가 곧 큐이므로 시작 위치만 옮긴다
        int[] counts = new int[times.length];
        int start = 0;
        for (int i = 0; i < times.length; i++) {
            while (times[start] < times[i] - span) start++;
            counts[i] = i - start + 1;
        }
        return counts;
