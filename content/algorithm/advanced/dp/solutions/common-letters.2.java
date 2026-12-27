        // 바로 앞 줄만 있으면 된다
        int[] before = new int[b.length() + 1];
        for (char x : a.toCharArray()) {
            int[] now = new int[b.length() + 1];
            for (int j = 1; j <= b.length(); j++) {
                if (x == b.charAt(j - 1)) now[j] = before[j - 1] + 1;
                else now[j] = Math.max(before[j], now[j - 1]);
            }
            before = now;
        }
        return before[b.length()];
