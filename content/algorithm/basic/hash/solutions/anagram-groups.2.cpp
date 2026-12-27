    // 정렬하는 대신 글자마다 센 횟수를 키로 쓴다
    std::unordered_set<std::string> keys;
    for (const std::string& w : words) {
        std::string count(26, '\0');
        for (char c : w) count[c - 'a']++;
        keys.insert(count);
    }
    return static_cast<int>(keys.size());
