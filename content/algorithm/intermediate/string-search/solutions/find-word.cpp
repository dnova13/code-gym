#include <iostream>
#include <string>
#include <vector>

/** fail[i]: s[0..i]에서 앞과 뒤가 같은 가장 긴 길이 */
std::vector<int> fail_table(const std::string& s) {
    std::vector<int> fail(s.size());
    for (int i = 1, k = 0; i < static_cast<int>(s.size()); i++) {
        while (k > 0 && s[i] != s[k]) k = fail[k - 1];
        if (s[i] == s[k]) k++;
        fail[i] = k;
    }
    return fail;
}

int count_word(const std::string& text, const std::string& word) {
    // <solve> return -1;
    auto fail = fail_table(word);
    int size = word.size(), k = 0, count = 0; // k: 지금까지 맞은 글자 수
    for (char c : text) {
        while (k > 0 && ⟦c != word[k]⟧) k = ⟦fail[k - 1]⟧; // text는 되돌아가지 않고 word만 당긴다
        if (c == word[k]) k++;
        if (⟦k == size⟧) {
            count++;
            k = ⟦fail[k - 1]⟧; // 겹쳐서 나오는 것도 찾으려고 이어 간다
        }
    }
    return count;
    // <end>
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    std::string text;
    std::cin >> text;
    std::string word;
    std::cin >> word;
    std::cout << count_word(text, word) << "\n";
}
