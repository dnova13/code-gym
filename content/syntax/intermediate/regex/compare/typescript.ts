const text = "사과 3개, 배 12개";
console.log(/\d+/.test(text)); // 일부라도 있나
console.log(/^\d+$/.test("12")); // 전체가 맞나
console.log([...text.matchAll(/\d+/g)].map((m) => m[0])); // g는 모두
console.log(text.replace(/\d+/g, "N"));

const m: RegExpMatchArray | null = text.match(/(?<name>\S+) (?<count>\d+)개/); // 묶음에 이름 붙이기
if (m?.groups) console.log(`${m.groups.name}=${m.groups.count}`);
console.log("a1b22c".split(/\d+/));
