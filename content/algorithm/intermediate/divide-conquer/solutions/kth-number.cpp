#include <iostream>
#include <utility>
#include <vector>

int kth_number(int k, std::vector<int> a) {
    // <solve> return -1;
    int left = 0, right = a.size() - 1, target = ⟦k - 1⟧; // 0부터 세는 자리
    while (left < right) {
        int pivot = a[left + (right - left) / 2], i = left, j = right;
        while (i <= j) { // 기준보다 작은 것은 왼쪽, 큰 것은 오른쪽으로
            while (a[i] < pivot) i++;
            while (⟦a[j] > pivot⟧) j--;
            if (i <= j) std::⟦swap⟧(a[i++], a[j--]);
        }
        if (target <= j) ⟦right = j⟧; // 답이 있는 쪽만 남긴다
        else if (target >= i) ⟦left = i⟧;
        else break; // 기준과 같은 값들 사이
    }
    return a[target];
    // <end>
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    int n;
    std::cin >> n;
    int k;
    std::cin >> k;
    std::vector<int> a(n);
    for (auto& x : a) std::cin >> x;
    std::cout << kth_number(k, a) << "\n";
}
