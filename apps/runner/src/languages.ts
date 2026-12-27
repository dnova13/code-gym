/** 언어별 실행 방법. 새 언어는 이미지를 만들고 여기에 한 줄 추가하면 된다. */
export interface LanguageSpec {
  image: string;
  file: string;
  /** 없으면 컴파일 단계를 건너뛴다 */
  compile?: string;
  run: string;
  memoryMb: number;
  compileTimeoutMs: number;
}

const JVM_FAST = "-XX:TieredStopAtLevel=1 -XX:+UseSerialGC -Xshare:auto";

export const languages: Record<string, LanguageSpec> = {
  kotlin: {
    image: "code-gym-kotlin",
    file: "Main.kt",
    compile:
      `JAVA_OPTS="-Xmx900m ${JVM_FAST}" kotlinc -nowarn -cp /opt/kotlinc/lib/coroutines.jar -d classes Main.kt`,
    run: "java -XX:+UseSerialGC -Xss64m -Xmx512m -cp classes:/opt/kotlinc/lib/kotlin-stdlib.jar:/opt/kotlinc/lib/kotlin-reflect.jar:/opt/kotlinc/lib/coroutines.jar MainKt",
    memoryMb: 1536,
    compileTimeoutMs: 60_000,
  },
  java: {
    image: "code-gym-java",
    file: "Main.java",
    compile: `javac -J-XX:TieredStopAtLevel=1 -encoding UTF-8 -d classes Main.java`,
    run: "java -XX:+UseSerialGC -Xss64m -Xmx512m -cp classes Main",
    memoryMb: 1024,
    compileTimeoutMs: 30_000,
  },
  go: {
    image: "code-gym-go",
    file: "main.go",
    compile: "go build -o app main.go",
    run: "./app",
    memoryMb: 1024,
    compileTimeoutMs: 40_000,
  },
  python: {
    image: "code-gym-python",
    file: "main.py",
    run: "python main.py",
    memoryMb: 512,
    compileTimeoutMs: 0,
  },
  typescript: {
    image: "code-gym-node",
    file: "main.mts",
    compile: "node /opt/ts/node_modules/typescript/bin/tsc -p /opt/ts/tsconfig.json --pretty false",
    run: "node main.mjs",
    memoryMb: 768,
    compileTimeoutMs: 30_000,
  },
  javascript: {
    image: "code-gym-node",
    file: "main.mjs",
    run: "node main.mjs",
    memoryMb: 512,
    compileTimeoutMs: 0,
  },
  c: {
    image: "code-gym-gcc",
    file: "main.c",
    compile:
      "gcc -std=c17 -D_POSIX_C_SOURCE=200809L -O1 -g -Wall -fsanitize=address,undefined -fno-sanitize-recover=undefined main.c -o app -lm -pthread",
    run: "./app",
    memoryMb: 768,
    compileTimeoutMs: 30_000,
  },
  cpp: {
    image: "code-gym-gcc",
    file: "main.cpp",
    // <regex>를 쓰면 GCC가 표준 라이브러리 안을 두고 잘못된 경고를 길게 내서 그 경고만 끈다
    compile:
      "g++ -std=c++20 -O1 -g -Wall -Wno-maybe-uninitialized -fsanitize=address,undefined -fno-sanitize-recover=undefined main.cpp -o app -pthread",
    run: "./app",
    memoryMb: 1024,
    compileTimeoutMs: 40_000,
  },
  "python-ai": {
    image: "code-gym-python-ai",
    file: "main.py",
    // 글꼴 목록을 쓰기 가능한 곳에 옮겨야 matplotlib이 경고 없이 바로 쓴다
    run: "sh -c 'cp -r /opt/cg/mpl /tmp/mpl && MPLCONFIGDIR=/tmp/mpl exec python main.py'",
    memoryMb: 2048,
    compileTimeoutMs: 0,
  },
};

/** 코드 정리 명령. `format-java`처럼 불러서 실행하면 정리된 코드가 출력으로 나온다 */
const formatters: Record<string, string> = {
  kotlin: "/opt/java/bin/java -XX:TieredStopAtLevel=1 -XX:+UseSerialGC -jar /opt/fmt/ktfmt.jar --kotlinlang-style - < Main.kt",
  java: "clang-format --style=file:/opt/fmt/java.clang-format Main.java",
  go: "gofmt main.go",
  python: "ruff format --no-cache --line-length 100 --stdin-filename main.py - < main.py",
  typescript: "prettier --print-width 100 main.mts",
  javascript: "prettier --print-width 100 main.mjs",
  c: "clang-format --style=file:/opt/fmt/c.clang-format main.c",
  cpp: "clang-format --style=file:/opt/fmt/cpp.clang-format main.cpp",
};
formatters["python-ai"] = formatters.python!;
for (const [lang, command] of Object.entries(formatters)) {
  languages[`format-${lang}`] = {
    image: "code-gym-format",
    file: languages[lang]!.file,
    run: `sh -c '${command}'`,
    memoryMb: 768,
    compileTimeoutMs: 0,
  };
}
