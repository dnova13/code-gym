#include <iostream>
#include <vector>

// <solve> long long count_inversions(std::vector<int>& a) {
// <solve>     return -1;
// <solve> }
long long sort(std::vector<int>& a, std::vector<int>& temp, int from, int to) { // from 이상 to 미만을 정렬하고 뒤바뀐 짝을 센다
    if (to - from <= 1) return ⟦0⟧;
    int mid = (from + to) / 2;
    long long count = sort(a, temp, from, mid) + ⟦sort(a, temp, mid, to)⟧;
    for (int i = from, j = mid, k = from; k < to; k++) {
        if (j == to || (i < mid && ⟦a[i] <= a[j]⟧)) temp[k] = a[i++];
        else {
            temp[k] = a[j++];
            count += ⟦mid - i⟧; // 왼쪽에 남은 것이 모두 더 크다
        }
    }
    std::copy(temp.begin() + from, temp.begin() + to, a.begin() + from);
    return count;
}

long long count_inversions(std::vector<int>& a) {
    std::vector<int> temp(a.size());
    return sort(a, temp, 0, static_cast<int>(a.size()));
}
// <end>

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    int n;
    std::cin >> n;
    std::vector<int> a(n);
    for (auto& x : a) std::cin >> x;
    std::cout << count_inversions(a) << "\n";
}
