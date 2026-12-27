#include <iostream>
#include <string>
#include <vector>

// 실제 일에서는 nlohmann/json 같은 라이브러리를 쓴다
std::string quote(const std::string& s) {
    std::string out = "\"";
    for (char c : s) {
        if (c == '"' || c == '\\') out += '\\';
        if (c == '\n') out += "\\n";
        else out += c;
    }
    return out + "\"";
}

std::string array(const std::vector<std::string>& items) {
    std::string out = "[";
    for (const auto& item : items) {
        if (out.size() > 1) out += ","; // 쉼표는 사이에만
        out += quote(item);
    }
    return out + "]";
}

int main() {
    std::cout << "{\"name\":" << quote("kim \"K\"") << ",\"age\":" << 20
              << ",\"tags\":" << array({"a", "b"}) << "}\n";
    std::cout << R"({"active":true,"memo":null})" << "\n"; // R"( )"이면 따옴표를 그대로 적는다
}
