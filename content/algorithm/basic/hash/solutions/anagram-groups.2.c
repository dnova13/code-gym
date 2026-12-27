    // 글자를 정렬하는 대신 횟수를 세어 다시 쓴다
    for (int i = 0; i < n; i++) {
        int count[26] = {0};
        for (char *c = words[i]; *c; c++) count[*c - 'a']++;
        char *out = words[i];
        for (int k = 0; k < 26; k++) {
            while (count[k]-- > 0) *out++ = (char)('a' + k);
        }
    }
    qsort(words, (size_t)n, sizeof words[0], by_word);
    int groups = 1;
    for (int i = 1; i < n; i++) groups += strcmp(words[i], words[i - 1]) != 0;
    return groups;
