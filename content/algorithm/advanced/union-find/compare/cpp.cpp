#include <iostream>
#include <numeric>
#include <vector>

class Groups {
    std::vector<int> parent;

public:
    explicit Groups(int n) : parent(n) { std::iota(parent.begin(), parent.end(), 0); } // 처음에는 모두 자기가 대표
    int find(int x) { // 묶음의 대표
        while (parent[x] != x) x = parent[x] = parent[parent[x]]; // 한 칸 건너뛰어 붙인다
        return x;
    }
    bool join(int a, int b) { // 새로 합쳤으면 true
        a = find(a);
        b = find(b);
        parent[a] = b; // 대표끼리 잇는다
        return a != b;
    }
};

int group_count(int n, const std::vector<std::vector<int>>& pairs) {
    Groups people(n);
    int groups = n;
    for (const auto& pair : pairs) {
        if (people.join(pair[0], pair[1])) groups--;
    }
    return groups;
}

int main() {
    std::cout << group_count(6, {{0, 1}, {2, 3}, {1, 3}, {0, 2}}) << "\n";
}
