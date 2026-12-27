const DAY = 24 * 60 * 60 * 1000;
const show = (d: Date): string => d.toISOString().slice(0, 10);

const day = new Date(Date.UTC(2026, 0, 30)); // 달은 0부터. 0이 1월이다
const later = new Date(day); // 복사해 두지 않으면 원본이 바뀐다
later.setUTCDate(later.getUTCDate() + 3);
console.log(show(later));
console.log(day.toLocaleDateString("en-US", { weekday: "long", timeZone: "UTC" }));

const end = new Date("2026-03-01"); // 날짜만 적으면 UTC로 읽는다
console.log(end > day);
console.log((end.getTime() - day.getTime()) / DAY); // 뺀 값은 밀리초다
console.log(new Date(day.getTime() + 90 * 60 * 1000).toISOString());
