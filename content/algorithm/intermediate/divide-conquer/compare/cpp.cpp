#include <iostream>
#include <vector>

std::vector<int> merge_sort(const std::vector<int>& a) {
    if (a.size() <= 1) return a;
    auto mid = a.begin() + a.size() / 2;
    std::vector<int> left = merge_sort({a.begin(), mid}); // 나눠서 풀기
    std::vector<int> right = merge_sort({mid, a.end()});
    std::vector<int> out;
    std::size_t i = 0, j = 0;
    while (i < left.size() && j < right.size()) { // 합치기: 맨 앞끼리 비교해 작은 것부터
        out.push_back(left[i] <= right[j] ? left[i++] : right[j++]);
    }
    out.insert(out.end(), left.begin() + i, left.end());
    out.insert(out.end(), right.begin() + j, right.end());
    return out;
}

int main() {
    for (const auto& x : merge_sort({5, 2, 8, 1, 6})) std::cout << x << " ";
    std::cout << "\n";
}
