        // 정렬하는 대신 글자마다 센 횟수를 키로 쓴다
        Set<String> keys = new HashSet<>();
        for (String w : words) {
            int[] count = new int[26];
            for (char c : w.toCharArray()) count[c - 'a']++;
            keys.add(Arrays.toString(count));
        }
        return keys.size();
