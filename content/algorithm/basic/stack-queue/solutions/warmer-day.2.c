    // 뒤에서부터 채우면, 이미 구한 답만큼 건너뛸 수 있다
    for (int i = n - 1; i >= 0; i--) {
        int j = i + 1;
        while (j < n && temps[j] <= temps[i]) j = out[j] > 0 ? j + out[j] : n;
        out[i] = j < n ? j - i : 0;
    }
