function watch(target, onChange) {
  return new Proxy(target, {
    get(t, key, receiver) {
      const value = Reflect.get(t, key, receiver);
      return typeof value === "object" && value !== null ? watch(value, onChange) : value; // 안쪽도 감싼다
    },
    set(t, key, value, receiver) {
      const old = t[key];
      const ok = Reflect.set(t, key, value, receiver); // 원래 하려던 일
      if (old !== value) onChange(key, old, value);
      return ok;
    },
  });
}

const state = watch({ count: 0, user: { name: "kim" } }, (k, a, b) => console.log(`${k}: ${a} → ${b}`));
state.count++;
state.user.name = "lee";
state.count = 1; // 같은 값이면 알리지 않는다

const strict = new Proxy({ name: "kim" }, {
  get(t, key) {
    if (!(key in t)) throw new ReferenceError(`${String(key)} 속성이 없습니다`);
    return t[key];
  },
});
try {
  strict.nmae;
} catch (e) {
  console.log(e.message);
}

const last = (array) => new Proxy(array, { // 음수 자리 허용하기
  get: (t, key, r) => (typeof key === "string" && /^-\d+$/.test(key) ? t[t.length + Number(key)] : Reflect.get(t, key, r)),
});
console.log(last([1, 2, 3])[-1]);
