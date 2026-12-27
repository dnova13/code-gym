#include <iostream>
#include <vector>

std::vector<int> insertion_sort(std::vector<int>& a) {
    int n = static_cast<int>(a.size());
    for (int i = 1; i < n; i++) {
        int x = a[i], j = i - 1; // x: 끼울 값
        while (j >= 0 && a[j] > x) { // 큰 것들을 뒤로 민다
            a[j + 1] = a[j];
            j--;
        }
        a[j + 1] = x;
    }
    return a;
}

int main() {
    std::vector<int> a = {5, 2, 8, 1};
    for (const auto& x : insertion_sort(a)) std::cout << x << " ";
    std::cout << "\n";
}
