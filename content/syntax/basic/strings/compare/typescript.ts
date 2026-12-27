const raw: string = "  apple,banana,kiwi  ";
const parts: string[] = raw.trim().split(",");
console.log(parts.join(" / "));

const name: string = "kim";
console.log(`${name.toUpperCase()} ${name.length} ${name.slice(0, 2)}`);
console.log((3.14159).toFixed(2));

console.log(raw.includes("an"));
console.log("a-b-a".replaceAll("a", "x"));
console.log("7".padStart(3, "0")); // 앞을 0으로 채우기
