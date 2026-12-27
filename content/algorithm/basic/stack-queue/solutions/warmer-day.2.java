        // 뒤에서부터 채우면, 이미 구한 답만큼 건너뛸 수 있다
        int n = temps.length;
        int[] wait = new int[n];
        for (int i = n - 2; i >= 0; i--) {
            int j = i + 1;
            while (j < n && temps[j] <= temps[i]) j = wait[j] > 0 ? j + wait[j] : n;
            if (j < n) wait[i] = j - i;
        }
        return wait;
