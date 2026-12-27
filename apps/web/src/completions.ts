import { snippetCompletion, type Completion, type CompletionContext, type CompletionResult } from "@codemirror/autocomplete";

/** 자동완성 단계: full은 키워드·함수·문법 틀, some은 키워드와 내가 쓴 이름, off는 없음 */
export type Assist = "full" | "some" | "off";

interface Dictionary {
  keywords: string;
  functions: string;
  /** [입력할 말, 들어갈 틀, 설명] */
  snippets: [string, string, string][];
}

const js: Dictionary = {
  keywords:
    "async await break case catch class const continue default delete do else export extends false finally for from function if import in instanceof let new null of return static super switch this throw true try typeof undefined var void while yield",
  functions:
    "console.log Number String Boolean parseInt parseFloat Number.isNaN Number.isInteger Math.max Math.min Math.floor Math.trunc Math.abs Math.round JSON.stringify JSON.parse Object.keys Object.values Object.entries Object.fromEntries Object.freeze Array.from Array.isArray Promise.all Promise.allSettled Promise.race Promise.resolve Promise.reject setTimeout map filter reduce forEach find findIndex some every includes indexOf slice splice concat push pop shift unshift sort toSorted reverse join split trim replace replaceAll startsWith endsWith padStart toUpperCase toLowerCase toString toFixed length flat flatMap at",
  snippets: [
    ["for", "for (let ${i} = 0; ${i} < ${n}; ${i}++) {\n\t${}\n}", "반복문"],
    ["forof", "for (const ${item} of ${items}) {\n\t${}\n}", "목록 반복"],
    ["if", "if (${조건}) {\n\t${}\n}", "조건문"],
    ["function", "function ${name}(${args}) {\n\t${}\n}", "함수"],
    ["arrow", "const ${name} = (${args}) => ${식};", "화살표 함수"],
    ["class", "class ${Name} {\n\tconstructor(${args}) {\n\t\t${}\n\t}\n}", "클래스"],
    ["try", "try {\n\t${}\n} catch (error) {\n\t${}\n}", "에러 처리"],
    ["promise", "new Promise((resolve, reject) => {\n\t${}\n})", "Promise 만들기"],
  ],
};
const python: Dictionary = {
  keywords:
    "False None True and as assert async await break case class continue def del elif else except finally for from global if import in is lambda match nonlocal not or pass raise return try while with yield",
  functions:
    "print input len range enumerate zip map filter sorted reversed sum min max abs round int float str bool list dict set tuple isinstance type open any all iter next append extend insert pop remove sort index count join split strip replace startswith endswith format items keys values get update asyncio.run asyncio.gather asyncio.sleep asyncio.create_task heapq.heappush heapq.heappop heapq.heapify",
  snippets: [
    ["for", "for ${item} in ${items}:\n\t${}", "반복문"],
    ["if", "if ${조건}:\n\t${}", "조건문"],
    ["def", "def ${name}(${args}):\n\t${}", "함수"],
    ["lambda", "lambda ${x}: ${식}", "람다"],
    ["class", "class ${Name}:\n\tdef __init__(self, ${args}):\n\t\t${}", "클래스"],
    ["try", "try:\n\t${}\nexcept ${ValueError} as e:\n\t${}", "에러 처리"],
    ["with", "with ${open(path)} as ${f}:\n\t${}", "with"],
    ["listcomp", "[${식} for ${x} in ${items} if ${조건}]", "리스트 표현식"],
  ],
};
const cLike: [string, string, string][] = [
  ["for", "for (int ${i} = 0; ${i} < ${n}; ${i}++) {\n\t${}\n}", "반복문"],
  ["if", "if (${조건}) {\n\t${}\n}", "조건문"],
  ["while", "while (${조건}) {\n\t${}\n}", "반복문"],
  ["switch", "switch (${값}) {\n\tcase ${1}:\n\t\t${}\n\t\tbreak;\n\tdefault:\n\t\t${}\n}", "switch"],
];

const dictionaries: Record<string, Dictionary> = {
  javascript: js,
  typescript: {
    keywords: `${js.keywords} abstract any as boolean declare enum implements infer interface is keyof namespace never number object private protected public readonly satisfies string type unknown`,
    functions: `${js.functions} Partial Required Readonly Record Pick Omit Exclude Extract ReturnType Awaited`,
    snippets: [
      ...js.snippets,
      ["interface", "interface ${Name} {\n\t${name}: ${string};\n}", "인터페이스"],
      ["type", "type ${Name} = ${타입};", "타입"],
      ["mapped", "type ${Name}<T> = { [K in keyof T]: ${T[K]} };", "mapped type"],
    ],
  },
  python,
  "python-ai": {
    keywords: python.keywords,
    functions: `${python.functions} display pd.DataFrame pd.Series pd.read_csv pd.concat pd.to_numeric groupby agg transform merge pivot_table sort_values reset_index fillna dropna astype loc iloc head describe value_counts mean std size np.array np.zeros np.arange np.linspace np.mean reshape torch.tensor torch.zeros torch.randn torch.linspace torch.no_grad torch.manual_seed torch.optim.SGD torch.optim.Adam nn.Module nn.Linear nn.ReLU nn.Sequential nn.MSELoss nn.CrossEntropyLoss model.parameters optimizer.zero_grad optimizer.step loss.backward unsqueeze squeeze argmax item plt.plot plt.show plt.title`,
    snippets: [
      ...python.snippets,
      ["trainloop", "for epoch in range(${epochs}):\n\tloss = loss_fn(model(x), y)\n\toptimizer.zero_grad()\n\tloss.backward()\n\toptimizer.step()", "학습 루프"],
      ["agg", 'df.groupby("${기준}", as_index=False).agg(${이름}=("${열}", "${sum}"))', "묶어서 집계"],
    ],
  },
  kotlin: {
    keywords:
      "abstract as break by class companion const constructor continue data do else enum false final finally for fun if import in infix init inline inner interface internal is it lateinit lazy null object open operator out override package private protected public reified return sealed super suspend this throw true try typealias val var when where while",
    functions:
      "println print readln listOf mutableListOf mapOf mutableMapOf setOf arrayOf intArrayOf toInt toIntOrNull toDouble toLong toString map filter reduce fold forEach forEachIndexed sortedBy sortedByDescending sorted groupBy associateBy first firstOrNull last any all none count sum sumOf maxOrNull minOrNull joinToString split trim repeat let run apply also with require check runBlocking launch async await awaitAll delay withContext coroutineScope Dispatchers.Default PriorityQueue",
    snippets: [
      ["for", "for (${item} in ${items}) {\n\t${}\n}", "반복문"],
      ["if", "if (${조건}) {\n\t${}\n}", "조건문"],
      ["fun", "fun ${name}(${args}): ${Unit} {\n\t${}\n}", "함수"],
      ["when", "when (${값}) {\n\t${조건} -> ${}\n\telse -> ${}\n}", "when"],
      ["lambda", "{ ${a} -> ${식} }", "람다"],
      ["dataclass", "data class ${Name}(val ${name}: ${String})", "데이터 클래스"],
      ["try", "try {\n\t${}\n} catch (e: ${Exception}) {\n\t${}\n}", "에러 처리"],
    ],
  },
  java: {
    keywords:
      "abstract boolean break byte case catch char class continue default do double else enum extends false final finally float for if implements import instanceof int interface long new null package permits private protected public record return sealed short static super switch synchronized this throw throws true try var void volatile while yield",
    functions:
      "System.out.println System.out.print System.out.printf Integer.parseInt Double.parseDouble String.valueOf String.format String.join Math.max Math.min Math.abs List.of Map.of Set.of Arrays.sort Arrays.stream Arrays.asList Collections.reverse Comparator.comparing Comparator.comparingInt Comparator.reverseOrder stream map mapToInt filter reduce collect toList forEach sorted sum add get set size contains put getOrDefault containsKey remove length charAt substring equals split trim isEmpty CompletableFuture.supplyAsync join Executors.newVirtualThreadPerTaskExecutor ArrayList HashMap HashSet PriorityQueue Scanner StringBuilder Optional AtomicInteger",
    snippets: [
      ...cLike,
      ["foreach", "for (${var} ${item} : ${items}) {\n\t${}\n}", "목록 반복"],
      ["lambda", "(${a}) -> ${식}", "람다"],
      ["method", "static ${int} ${name}(${args}) {\n\t${}\n}", "메서드"],
      ["record", "record ${Name}(${String} ${name}) {}", "record"],
      ["try", "try {\n\t${}\n} catch (${Exception} e) {\n\t${}\n}", "에러 처리"],
    ],
  },
  go: {
    keywords:
      "any bool break byte case chan const continue default defer else error fallthrough false float64 for func go goto if import int int64 interface map nil package range return rune select string struct switch true type var",
    functions:
      "fmt.Println fmt.Print fmt.Printf fmt.Sprintf fmt.Fscan fmt.Errorf strconv.Atoi strconv.Itoa strings.Split strings.Join strings.TrimSpace strings.Contains slices.Sort slices.SortFunc slices.Max slices.BinarySearch errors.New errors.Is errors.As len cap append make copy close delete panic recover min max time.Sleep time.After time.Now time.Since time.Millisecond context.Background context.WithCancel context.WithTimeout sync.WaitGroup sync.Mutex heap.Push heap.Pop heap.Init",
    snippets: [
      ["for", "for ${i} := 0; ${i} < ${n}; ${i}++ {\n\t${}\n}", "반복문"],
      ["forrange", "for ${i}, ${v} := range ${items} {\n\t${}\n}", "목록 반복"],
      ["if", "if ${조건} {\n\t${}\n}", "조건문"],
      ["iferr", "if err != nil {\n\treturn ${err}\n}", "에러 확인"],
      ["func", "func ${name}(${args}) ${int} {\n\t${}\n}", "함수"],
      ["gofunc", "go func() {\n\t${}\n}()", "고루틴"],
      ["struct", "type ${Name} struct {\n\t${Field} ${string}\n}", "구조체"],
      ["select", "select {\ncase ${v} := <-${ch}:\n\t${}\ncase <-${ctx}.Done():\n\t${}\n}", "select"],
    ],
  },
  c: {
    keywords:
      "auto bool break case char const continue default do double else enum extern false float for if inline int long NULL return short signed sizeof static struct switch true typedef union unsigned void volatile while",
    functions:
      "printf scanf snprintf malloc calloc realloc free strtol strtod strlen strcmp strncpy memcpy memset qsort bsearch puts fgets exit abs pthread_create pthread_join pthread_mutex_lock pthread_mutex_unlock",
    snippets: [
      ...cLike,
      ["func", "${int} ${name}(${args}) {\n\t${}\n}", "함수"],
      ["struct", "typedef struct {\n\t${int} ${name};\n} ${Name};", "구조체"],
      ["funcptr", "${int} (*${name})(${int})", "함수 포인터"],
      ["include", "#include <${stdio.h}>", "include"],
    ],
  },
  cpp: {
    keywords:
      "auto bool break case catch char class concept const constexpr continue default delete do double else enum explicit false float for friend if inline int long mutable namespace new noexcept nullptr operator private protected public requires return short sizeof static static_cast struct switch template this throw true try typename unsigned using virtual void while",
    functions:
      "std::cout std::cin std::string std::vector std::map std::unordered_map std::set std::optional std::nullopt std::pair std::sort std::find std::max std::min std::accumulate std::reverse std::lower_bound std::upper_bound std::stoi std::to_string std::move std::make_unique std::make_shared std::unique_ptr std::shared_ptr std::weak_ptr std::async std::launch::async std::thread std::jthread std::mutex std::atomic std::priority_queue std::greater std::function push_back emplace_back begin end size empty top pop push get front back",
    snippets: [
      ...cLike,
      ["foreach", "for (const auto& ${item} : ${items}) {\n\t${}\n}", "목록 반복"],
      ["lambda", "[${&}](${args}) { return ${식}; }", "람다"],
      ["class", "class ${Name} {\npublic:\n\t${}\n};", "클래스"],
      ["try", "try {\n\t${}\n} catch (const std::exception& e) {\n\t${}\n}", "에러 처리"],
    ],
  },
};

const cache = new Map<string, Completion[]>();
function options(lang: string, assist: Assist): Completion[] {
  const key = `${lang}:${assist}`;
  const cached = cache.get(key);
  if (cached) return cached;
  const dict = dictionaries[lang];
  if (!dict) return [];
  const list: Completion[] = dict.keywords.split(" ").map((label) => ({ label, type: "keyword" }));
  if (assist === "full") {
    list.push(...dict.functions.split(" ").map((label): Completion => ({ label, type: "function" })));
    list.push(...dict.snippets.map(([label, template, detail]) => snippetCompletion(template, { label, detail, type: "text", boost: 1 })));
  }
  cache.set(key, list);
  return list;
}

export function completionSource(lang: string, assist: Assist) {
  return (context: CompletionContext): CompletionResult | null => {
    const word = context.matchBefore(/[\w$:.]*/);
    if (!word || (word.from === word.to && !context.explicit)) return null;
    const known = options(lang, assist);
    const labels = new Set(known.map((o) => o.label));
    const text = word.text;
    // `nums.ma`처럼 점 뒤를 치고 있으면 점 뒤부터 맞춘다. `Math.ma`처럼 통째로 아는 이름은 그대로 둔다
    const dot = Math.max(text.lastIndexOf("."), text.lastIndexOf(":"));
    const whole = dot < 0 || known.some((o) => o.label.startsWith(text));
    const from = whole ? word.from : word.from + dot + 1;

    const doc = context.state.doc.toString();
    const names = new Set<string>();
    for (const match of doc.matchAll(/[A-Za-z_$][\w$]{2,}/g)) {
      const end = match.index + match[0].length;
      if (end !== context.pos && !labels.has(match[0])) names.add(match[0]);
    }
    return {
      from,
      options: [...known, ...[...names].map((label): Completion => ({ label, type: "variable" }))],
      validFor: /^\w*$/,
    };
  };
}
