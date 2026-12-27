#include <iostream>
#include <string>
#include <vector>

int unit_length(const std::string& s) {
    // <solve> return -1;
    int n = s.size(), k = 0;
    std::vector<int> fail(n); // fail[i]: s[0..i]에서 앞과 뒤가 같은 가장 긴 길이
    for (int i = 1; i < n; i++) {
        while (k > 0 && ⟦s[i] != s[k]⟧) k = ⟦fail[k - 1]⟧;
        if (s[i] == s[k]) k++;
        fail[i] = ⟦k⟧;
    }
    int unit = ⟦n - k⟧; // 이만큼 밀면 자기 자신과 겹친다
    return ⟦n % unit⟧ == 0 ? unit : n; // 딱 나누어떨어져야 되풀이다
    // <end>
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    std::string s;
    std::cin >> s;
    std::cout << unit_length(s) << "\n";
}
