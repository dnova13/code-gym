#include <algorithm>
#include <iostream>
#include <map>
#include <string>
#include <vector>

int main() {
    std::vector<int> nums{3, 1};
    nums.push_back(2);
    std::sort(nums.begin(), nums.end());
    std::cout << nums[0] << " " << nums.back() << " " << nums.size() << "\n";
    bool found = std::find(nums.begin(), nums.end(), 2) != nums.end();
    std::cout << found << "\n";

    std::map<std::string, int> ages{{"kim", 20}}; // 키 순서로 정렬된다
    ages["lee"] = 30;
    std::cout << ages.at("kim") << " " << ages.contains("park") << "\n";
    for (const auto& [name, age] : ages) std::cout << name << " " << age << "\n";

    std::map<char, int> count;
    for (char ch : std::string("hello")) count[ch]++; // 없는 키는 0에서 시작
    std::cout << count['l'] << "\n";
}
