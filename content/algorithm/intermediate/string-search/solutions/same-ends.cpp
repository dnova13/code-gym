#include <iostream>
#include <string>
#include <vector>

std::vector<int> same_ends(const std::string& s) {
    // <solve> return {};
    int n = s.size();
    std::vector<int> fail(n), sizes; // fail[i]: s[0..i]에서 앞과 뒤가 같은 가장 긴 길이
    for (int i = 1, k = 0; i < n; i++) {
        while (k > 0 && s[i] != s[k]) k = ⟦fail[k - 1]⟧;
        if (s[i] == s[k]) k++;
        fail[i] = k;
    }
    for (int size = ⟦n⟧; ⟦size > 0⟧; size = ⟦fail[size - 1]⟧) { // 가장 긴 것 안에서 다시 가장 긴 것
        sizes.push_back(size);
    }
    return sizes;
    // <end>
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    std::string s;
    std::cin >> s;
    for (int x : same_ends(s)) std::cout << x << " ";
    std::cout << "\n";
}
