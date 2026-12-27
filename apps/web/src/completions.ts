import { insertCompletionText, snippet, snippetCompletion, type Completion, type CompletionContext, type CompletionResult } from "@codemirror/autocomplete";
import { syntaxTree } from "@codemirror/language";

/** 자동완성 단계: full은 키워드·함수·문법 틀, some은 키워드와 내가 쓴 이름, off는 없음 */
export type Assist = "full" | "some" | "off";

interface Dictionary {
  keywords: string;
  /** 어디서나 쓰는 함수와 이름. 한 줄에 `이름(인자,인자) 설명`. λ는 람다 자리다 */
  functions: string;
  /** 점 뒤에 쓰는 것 */
  members: string;
  /** [입력할 말, 들어갈 틀, 설명] */
  snippets: [string, string, string][];
}

const js: Dictionary = {
  keywords:
    "async await break case catch class const continue default delete do else export extends false finally for from function if import in instanceof let new null of return static super switch this throw true try typeof undefined var void while yield",
  functions: `console.log(값) 출력
console.error(값) 에러로 출력
Number(값) 숫자로 바꾸기
String(값) 문자열로 바꾸기
Boolean(값) 참/거짓으로 바꾸기
parseInt(글자,10) 정수로 읽기
parseFloat(글자) 소수로 읽기
structuredClone(값) 깊은 복사
setTimeout(λ0,ms) 나중에 한 번 실행
setInterval(λ0,ms) 되풀이해 실행
clearTimeout(id) 예약 취소
Number.isNaN(값) NaN인지
Number.isInteger(값) 정수인지
Math.max(a,b) 큰 값. 배열은 ...으로 펼친다
Math.min(a,b) 작은 값
Math.floor(x) 내림
Math.ceil(x) 올림
Math.round(x) 반올림
Math.trunc(x) 소수점 버리기
Math.abs(x) 절댓값
Math.sqrt(x) 제곱근
Math.random() 0 이상 1 미만의 무작위 수
JSON.stringify(값) JSON 글자로
JSON.parse(글자) JSON 읽기
Object.keys(obj) 이름 목록
Object.values(obj) 값 목록
Object.entries(obj) [이름, 값] 목록
Object.fromEntries(목록) 목록을 객체로
Object.assign(대상,obj) 합치기
Object.freeze(obj) 못 고치게 하기
Array.from(목록) 배열로 만들기
Array.isArray(값) 배열인지
Promise.all(목록) 모두 끝나기를 기다린다
Promise.allSettled(목록) 실패해도 모두 기다린다
Promise.race(목록) 가장 먼저 끝난 것
Promise.resolve(값) 성공한 Promise
Promise.reject(에러) 실패한 Promise
Date.now() 지금 시각(ms)
new Map() 키와 값 모음
new Set() 겹치지 않는 모음`,
  members: `length 길이
size Map, Set의 개수
map(λ) 하나씩 바꿔 새 배열
filter(λ) 조건에 맞는 것만
reduce(λ2,처음값) 하나로 모으기
forEach(λ) 하나씩 실행
find(λ) 맞는 첫 값
findIndex(λ) 맞는 첫 자리
some(λ) 하나라도 맞는지
every(λ) 모두 맞는지
flatMap(λ) 바꾼 뒤 한 겹 펴기
flat() 한 겹 펴기
includes(값) 들어 있는지
indexOf(값) 자리. 없으면 -1
slice(시작,끝) 잘라 내기. 원본은 그대로
splice(시작,개수) 지우거나 끼우기. 원본이 바뀐다
concat(배열) 이어 붙이기
push(값) 뒤에 넣기
pop() 뒤에서 꺼내기
shift() 앞에서 꺼내기
unshift(값) 앞에 넣기
sort(λ2) 정렬. 원본이 바뀐다
toSorted(λ2) 정렬한 새 배열
reverse() 뒤집기. 원본이 바뀐다
join(구분) 문자열로 잇기
at(-1) 자리의 값. 음수는 뒤에서
fill(값) 모두 채우기
split(구분) 나누기
trim() 양쪽 공백 없애기
replace(찾기,바꾸기) 처음 하나만 바꾸기
replaceAll(찾기,바꾸기) 모두 바꾸기
startsWith(글자) 이것으로 시작하는지
endsWith(글자) 이것으로 끝나는지
padStart(길이,글자) 앞을 채우기
repeat(횟수) 되풀이
toUpperCase() 대문자로
toLowerCase() 소문자로
charCodeAt(자리) 글자 번호
toFixed(자릿수) 소수점 자릿수 맞추기
toString() 문자열로
get(키) 꺼내기
set(키,값) 넣기
has(키) 있는지
add(값) Set에 넣기
delete(키) 지우기
clear() 비우기
keys() 키 목록
values() 값 목록
entries() [키, 값] 목록
then(λ) 성공하면
catch(λ) 실패하면
finally(λ0) 끝나면 항상`,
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
  functions: `print(값) 출력
input() 한 줄 읽기
len(목록) 길이
range(n) 0부터 n-1까지
enumerate(목록) 번호와 값을 함께
zip(a,b) 나란히 묶기
map(함수,목록) 하나씩 바꾸기
filter(함수,목록) 조건에 맞는 것만
sorted(목록) 정렬한 새 목록
reversed(목록) 거꾸로
sum(목록) 합
min(목록) 가장 작은 값
max(목록) 가장 큰 값
abs(x) 절댓값
round(x,자릿수) 반올림
divmod(a,b) 몫과 나머지
int(값) 정수로 바꾸기
float(값) 소수로 바꾸기
str(값) 문자열로 바꾸기
bool(값) 참/거짓으로 바꾸기
list(값) 리스트로 바꾸기
dict(값) 딕셔너리로 바꾸기
set(값) 겹치지 않는 모음으로
tuple(값) 튜플로 바꾸기
isinstance(값,타입) 이 타입인지
type(값) 타입 보기
open(경로) 파일 열기
any(목록) 하나라도 참인지
all(목록) 모두 참인지
iter(목록) 이터레이터 만들기
next(it) 다음 값
ord(글자) 글자 번호
chr(번호) 번호의 글자
super() 부모 클래스
asyncio.run(main()) 비동기 시작
asyncio.gather(a,b) 함께 실행하고 기다리기
asyncio.sleep(초) 잠깐 쉬기
asyncio.create_task(코루틴) 먼저 시작해 두기
heapq.heappush(heap,값) 힙에 넣기
heapq.heappop(heap) 가장 작은 값 꺼내기
heapq.heapify(목록) 목록을 힙으로
math.sqrt(x) 제곱근
math.floor(x) 내림
math.ceil(x) 올림
math.gcd(a,b) 최대공약수
math.inf 무한대
functools.cache 결과를 기억하는 데코레이터
functools.reduce(함수,목록) 하나로 모으기
itertools.permutations(목록) 순열
itertools.combinations(목록,n) 조합
collections.Counter(목록) 개수 세기
collections.defaultdict(list) 없는 키에 처음 값
collections.deque() 양쪽에서 넣고 빼는 큐`,
  members: `append(값) 뒤에 넣기
extend(목록) 뒤에 이어 붙이기
insert(자리,값) 끼워 넣기
pop() 꺼내며 지우기
popleft() deque 앞에서 꺼내기
appendleft(값) deque 앞에 넣기
remove(값) 처음 나온 값 지우기
sort() 정렬. 원본이 바뀐다
reverse() 뒤집기. 원본이 바뀐다
index(값) 자리. 없으면 에러
count(값) 개수
copy() 얕은 복사
clear() 비우기
join(목록) 이 글자를 사이에 넣어 잇기
split(구분) 나누기
strip() 양쪽 공백 없애기
replace(찾기,바꾸기) 모두 바꾸기
startswith(글자) 이것으로 시작하는지
endswith(글자) 이것으로 끝나는지
find(글자) 자리. 없으면 -1
upper() 대문자로
lower() 소문자로
isdigit() 숫자로만 되어 있는지
zfill(길이) 앞을 0으로 채우기
items() 키와 값을 함께
keys() 키 목록
values() 값 목록
get(키,기본값) 없으면 기본값
setdefault(키,기본값) 없으면 넣고 꺼내기
update(다른것) 합치기
add(값) set에 넣기
discard(값) set에서 지우기
most_common(n) Counter에서 많은 순서
read() 파일 전부 읽기
write(글자) 파일에 쓰기`,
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
  ["switch", "switch (${값}) {\n\tcase ${경우}:\n\t\t${}\n\t\tbreak;\n\tdefault:\n\t\t${}\n}", "switch"],
];

const dictionaries: Record<string, Dictionary> = {
  javascript: js,
  typescript: {
    keywords: `${js.keywords} abstract any as boolean declare enum implements infer interface is keyof namespace never number object private protected public readonly satisfies string type unknown Partial Required Readonly Record Pick Omit Exclude Extract ReturnType Awaited`,
    functions: js.functions,
    members: js.members,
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
    functions: `${python.functions}
display(표) 표로 보여 주기
pd.DataFrame(자료) 표 만들기
pd.Series(자료) 열 하나 만들기
pd.read_csv(경로) CSV 읽기
pd.concat([a,b]) 이어 붙이기
pd.to_numeric(열) 숫자로 바꾸기
pd.to_datetime(열) 날짜로 바꾸기
np.array(목록) 배열 만들기
np.zeros(모양) 0으로 채운 배열
np.ones(모양) 1로 채운 배열
np.arange(n) 0부터 n-1까지
np.linspace(시작,끝,개수) 고르게 나눈 값
np.mean(a) 평균
np.where(조건,a,b) 맞으면 a, 아니면 b
np.concatenate([a,b]) 이어 붙이기
np.random.default_rng(0) 무작위 수 만들기
torch.tensor(목록) 텐서 만들기
torch.zeros(모양) 0으로 채운 텐서
torch.ones(모양) 1로 채운 텐서
torch.randn(모양) 무작위 텐서
torch.arange(n) 0부터 n-1까지
torch.linspace(시작,끝,개수) 고르게 나눈 값
torch.cat([a,b]) 이어 붙이기
torch.stack(목록) 새 방향으로 쌓기
torch.softmax(x,dim=-1) 합이 1인 비율로
torch.relu(x) 음수를 0으로
torch.no_grad() 기울기 기록 끄기
torch.manual_seed(0) 무작위 순서 고정
torch.save(값,경로) 저장
torch.load(경로,weights_only=True) 불러오기
torch.optim.SGD(가중치,lr=0.1) 최적화 도구
torch.optim.Adam(가중치,lr=0.001) 최적화 도구
nn.Module 모델의 부모 클래스
nn.Linear(들어옴,나감) 모두 잇는 층
nn.Conv2d(들어옴,나감,3) 합성곱 층
nn.Embedding(개수,크기) 번호를 벡터로
nn.LSTM(들어옴,크기,batch_first=True) 순서를 읽는 층
nn.LayerNorm(크기) 정규화 층
nn.Dropout(0.5) 일부 끄기
nn.ReLU() 활성화 함수
nn.Sequential(층) 층을 차례로
nn.MSELoss() 회귀 손실
nn.CrossEntropyLoss() 분류 손실
plt.plot(x,y) 선 그래프
plt.scatter(x,y) 점 그래프
plt.bar(x,높이) 막대 그래프
plt.hist(값) 히스토그램
plt.title(글자) 제목
plt.xlabel(글자) 가로축 이름
plt.legend() 범례
plt.show() 그래프 보여 주기`,
    members: `${python.members}
shape 모양
dtype 값의 종류
columns 열 이름
index 줄 이름
loc 이름으로 고르기
iloc 번호로 고르기
head(n) 앞의 n줄
info() 열과 빈 값 살펴보기
describe() 숫자 열 요약
groupby(열) 묶기
agg(이름=(열,함수)) 묶어서 집계
transform(함수) 줄 수를 지키며 집계
merge(표,on=열) 표 합치기
pivot_table(index=열,columns=열,values=열) 피벗
sort_values(열) 정렬
reset_index() 줄 번호 다시 매기기
value_counts() 종류별 개수
fillna(값) 빈 값 채우기
dropna() 빈 값이 있는 줄 빼기
isna() 비었는지
isin(목록) 목록에 있는지
astype(타입) 종류 바꾸기
drop_duplicates() 겹치는 줄 빼기
apply(함수) 하나씩 함수 쓰기
mean() 평균
sum() 합
std() 표준편차
max() 가장 큰 값
argmax() 가장 큰 자리
reshape(모양) 모양 바꾸기
unsqueeze(0) 크기 1인 방향 넣기
squeeze(1) 크기 1인 방향 빼기
permute(순서) 방향 순서 바꾸기
flatten() 펴기
item() 숫자 하나 꺼내기
tolist() 리스트로
float() 소수로
long() 정수로
to(장치) 장치 옮기기
detach() 기울기에서 떼어 내기
backward() 기울기 계산
zero_grad() 기울기 비우기
step() 가중치 고치기
parameters() 가중치 목록
state_dict() 저장할 가중치
train() 학습 상태로
eval() 평가 상태로`,
    snippets: [
      ...python.snippets,
      ["trainloop", "for epoch in range(${epochs}):\n\tloss = loss_fn(model(x), y)\n\toptimizer.zero_grad()\n\tloss.backward()\n\toptimizer.step()", "학습 루프"],
      ["agg", 'df.groupby("${기준}", as_index=False).agg(${이름}=("${열}", "${sum}"))', "묶어서 집계"],
    ],
  },
  kotlin: {
    keywords:
      "abstract as break by class companion const constructor continue data do else enum false final finally for fun if import in infix init inline inner interface internal is it lateinit lazy null object open operator out override package private protected public reified return sealed super suspend this throw true try typealias val var when where while",
    functions: `println(값) 출력하고 줄바꿈
print(값) 출력
readln() 한 줄 읽기
listOf(값) 고칠 수 없는 리스트
mutableListOf(값) 고칠 수 있는 리스트
mapOf(키 to 값) 고칠 수 없는 맵
mutableMapOf(키 to 값) 고칠 수 있는 맵
setOf(값) 고칠 수 없는 집합
mutableSetOf(값) 고칠 수 있는 집합
arrayOf(값) 배열
intArrayOf(값) 정수 배열
IntArray(크기) 0으로 채운 정수 배열
emptyList() 빈 리스트
ArrayDeque() 스택, 큐로 쓰기
PriorityQueue() 우선순위 큐
maxOf(a,b) 큰 값
minOf(a,b) 작은 값
repeat(횟수){λ} 되풀이
require(조건){λs} 인자 확인. 아니면 에러
check(조건){λs} 상태 확인. 아니면 에러
error(글자) 에러 던지기
runCatching{λs} 실패해도 Result로 받기
lazy{λs} 처음 쓸 때 계산
with(값){λs} 그 값 안에서 실행
buildString{λs} 문자열 만들기
sequence{λs} 하나씩 만드는 목록
runBlocking{λs} 코루틴 시작
coroutineScope{λs} 안의 코루틴을 모두 기다린다
withContext(문맥){λs} 다른 스레드에서 실행
delay(ms) 잠깐 쉬기
flow{λs} 하나씩 보내는 흐름
Dispatchers.Default 계산용 스레드
Dispatchers.IO 읽고 쓰기용 스레드
Int.MAX_VALUE 가장 큰 Int`,
    members: `size 개수
length 문자열 길이
indices 자리의 범위
lastIndex 마지막 자리
toInt() Int로. 실패하면 에러
toIntOrNull() Int로. 실패하면 null
toDouble() Double로
toLong() Long으로
toString() 문자열로
toList() 리스트로
toMutableList() 고칠 수 있는 리스트로
toSet() 집합으로
toMap() 맵으로
map{λ} 하나씩 바꾸기
mapNotNull{λ} 바꾸고 null 빼기
mapIndexed{λ2} 자리와 함께 바꾸기
flatMap{λ} 바꾼 뒤 펴기
filter{λ} 조건에 맞는 것만
filterNotNull() null 빼기
reduce{λ2} 하나로 모으기
fold(처음값){λ2} 처음 값부터 모으기
forEach{λ} 하나씩 실행
forEachIndexed{λ2} 자리와 함께 실행
sorted() 정렬한 새 리스트
sortedBy{λ} 기준으로 정렬
sortedByDescending{λ} 큰 것부터 정렬
reversed() 거꾸로
groupBy{λ} 기준으로 묶기
associateBy{λ} 기준을 키로 맵 만들기
partition{λ} 맞는 것과 아닌 것으로 나누기
zip(목록) 나란히 묶기
chunked(크기) 몇 개씩 자르기
windowed(크기) 한 칸씩 밀며 자르기
distinct() 겹치는 것 빼기
first() 첫 값
firstOrNull{λ} 맞는 첫 값. 없으면 null
last() 마지막 값
any{λ} 하나라도 맞는지
all{λ} 모두 맞는지
none{λ} 하나도 없는지
count{λ} 맞는 개수
sum() 합
sumOf{λ} 계산한 값의 합
maxOrNull() 가장 큰 값
minOrNull() 가장 작은 값
maxByOrNull{λ} 기준이 가장 큰 것
joinToString(구분) 문자열로 잇기
take(n) 앞의 n개
drop(n) 앞의 n개 빼기
split(구분) 나누기
trim() 양쪽 공백 없애기
substring(시작,끝) 잘라 내기
replace(찾기,바꾸기) 모두 바꾸기
startsWith(글자) 이것으로 시작하는지
contains(값) 들어 있는지
uppercase() 대문자로
lowercase() 소문자로
isEmpty() 비었는지
isNotBlank() 글자가 있는지
padStart(길이,글자) 앞을 채우기
add(값) 넣기
remove(값) 지우기
removeLast() 마지막 것 꺼내기
getOrDefault(키,기본값) 없으면 기본값
getOrPut(키){λs} 없으면 넣고 꺼내기
containsKey(키) 키가 있는지
keys 키 목록
values 값 목록
entries 키와 값 목록
let{λ} 값을 it으로 받아 결과 돌려주기
also{λ} 값을 it으로 받고 그대로 돌려주기
apply{λs} this로 고치고 그대로 돌려주기
run{λs} this로 받아 결과 돌려주기
use{λ} 다 쓰면 닫기
launch{λs} 결과 없이 시작
async{λs} 결과가 있는 작업 시작
await() 결과 기다리기
awaitAll() 모두 기다리기
join() 끝나기를 기다리기
collect{λ} Flow에서 하나씩 받기
copy(이름=값) 일부만 바꿔 복사`,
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
    functions: `System.out.println(값) 출력하고 줄바꿈
System.out.print(값) 출력
System.out.printf(형식,값) 형식에 맞춰 출력
Integer.parseInt(글자) int로 바꾸기
Integer.compare(a,b) 정수 비교
Integer.MAX_VALUE 가장 큰 int
Double.parseDouble(글자) double로 바꾸기
String.valueOf(값) 문자열로 바꾸기
String.format(형식,값) 형식에 맞춘 문자열
String.join(구분,목록) 문자열로 잇기
Math.max(a,b) 큰 값
Math.min(a,b) 작은 값
Math.abs(x) 절댓값
Math.sqrt(x) 제곱근
Math.floorMod(a,b) 음수가 없는 나머지
List.of(값) 고칠 수 없는 리스트
Map.of(키,값) 고칠 수 없는 맵
Set.of(값) 고칠 수 없는 집합
Arrays.sort(배열) 배열 정렬
Arrays.fill(배열,값) 모두 채우기
Arrays.toString(배열) 배열을 글자로
Arrays.stream(배열) 배열을 스트림으로
Arrays.asList(값) 크기를 못 바꾸는 리스트
Collections.sort(목록) 리스트 정렬
Collections.reverse(목록) 뒤집기
Comparator.comparing(λ) 기준으로 비교
Comparator.comparingInt(λ) 정수 기준으로 비교
Comparator.reverseOrder() 큰 것부터
Collectors.groupingBy(λ) 기준으로 묶기
Collectors.joining(구분) 문자열로 잇기
Collectors.toMap(λ,λ) 맵으로 모으기
IntStream.range(시작,끝) 정수 범위. 끝은 제외
Stream.of(값) 스트림 만들기
Optional.of(값) 값이 있는 Optional
Optional.ofNullable(값) null일 수도 있는 값
Optional.empty() 빈 Optional
Objects.equals(a,b) null도 되는 비교
Objects.requireNonNull(값) null이면 에러
CompletableFuture.supplyAsync(λ0) 따로 실행하고 결과 받기
Executors.newVirtualThreadPerTaskExecutor() 가상 스레드로 실행
Thread.sleep(ms) 잠깐 쉬기
new ArrayList<>() 고칠 수 있는 리스트
new HashMap<>() 맵
new HashSet<>() 집합
new ArrayDeque<>() 스택, 큐로 쓰기
new PriorityQueue<>() 우선순위 큐
new StringBuilder() 문자열 만들기
new Scanner(System.in) 입력 읽기`,
    members: `length() 문자열 길이. 배열은 괄호 없이 length
size() 리스트, 맵의 개수
charAt(자리) 자리의 글자
substring(시작,끝) 잘라 내기
equals(값) 내용이 같은지
compareTo(값) 크기 비교
contains(값) 들어 있는지
indexOf(값) 자리. 없으면 -1
split(구분) 나누기
trim() 양쪽 공백 없애기
strip() 양쪽 공백 없애기
replace(찾기,바꾸기) 모두 바꾸기
startsWith(글자) 이것으로 시작하는지
toUpperCase() 대문자로
toLowerCase() 소문자로
toCharArray() 글자 배열로
isEmpty() 비었는지
isBlank() 공백뿐인지
repeat(횟수) 되풀이
formatted(값) 형식에 값 넣기
add(값) 넣기
get(자리) 꺼내 보기
set(자리,값) 바꾸기
remove(값) 지우기
getFirst() 첫 값
getLast() 마지막 값
sort(비교) 정렬
put(키,값) 맵에 넣기
getOrDefault(키,기본값) 없으면 기본값
containsKey(키) 키가 있는지
merge(키,값,함수) 없으면 넣고, 있으면 합치기
computeIfAbsent(키,λ) 없으면 만들어 넣기
putIfAbsent(키,값) 없을 때만 넣기
keySet() 키 목록
values() 값 목록
entrySet() 키와 값 목록
getKey() 키
getValue() 값
push(값) 스택에 넣기
pop() 스택에서 꺼내기
offer(값) 큐에 넣기
poll() 큐에서 꺼내기. 없으면 null
peek() 다음 것 보기
append(값) StringBuilder에 붙이기
toString() 문자열로
stream() 스트림으로
map(λ) 하나씩 바꾸기
mapToInt(λ) int로 바꾸기
filter(λ) 조건에 맞는 것만
flatMap(λ) 바꾼 뒤 펴기
reduce(처음값,λ2) 하나로 모으기
sorted() 정렬
distinct() 겹치는 것 빼기
limit(n) 앞의 n개
collect(모으기) 모으기
toList() 고칠 수 없는 리스트로
forEach(λ) 하나씩 실행
sum() 합
count() 개수
anyMatch(λ) 하나라도 맞는지
allMatch(λ) 모두 맞는지
findFirst() 첫 값 (Optional)
orElse(기본값) 없으면 기본값
orElseThrow() 없으면 에러
ifPresent(λ) 있으면 실행
isPresent() 있는지
getMessage() 에러 내용
nextInt() 정수 읽기
nextLine() 한 줄 읽기
join() 끝나기를 기다리기`,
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
    functions: `fmt.Println(값) 출력하고 줄바꿈
fmt.Print(값) 출력
fmt.Printf(형식,값) 형식에 맞춰 출력
fmt.Sprintf(형식,값) 형식에 맞춘 문자열
fmt.Fscan(reader,&값) 입력 읽기
fmt.Errorf(형식,err) 에러 만들기. %w로 감싼다
strconv.Atoi(글자) 정수로. 에러도 돌려준다
strconv.Itoa(n) 정수를 문자열로
strconv.ParseFloat(글자,64) 소수로 바꾸기
strings.Split(s,구분) 나누기
strings.Fields(s) 공백으로 나누기
strings.Join(목록,구분) 문자열로 잇기
strings.TrimSpace(s) 양쪽 공백 없애기
strings.Contains(s,글자) 들어 있는지
strings.HasPrefix(s,글자) 이것으로 시작하는지
strings.ReplaceAll(s,찾기,바꾸기) 모두 바꾸기
strings.Repeat(s,횟수) 되풀이
strings.ToUpper(s) 대문자로
strings.ToLower(s) 소문자로
strings.Builder 문자열 만들기
slices.Sort(s) 정렬. 원본이 바뀐다
slices.SortFunc(s,비교) 비교 함수로 정렬
slices.Contains(s,값) 들어 있는지
slices.Index(s,값) 자리. 없으면 -1
slices.Reverse(s) 뒤집기
slices.Max(s) 가장 큰 값
slices.Min(s) 가장 작은 값
slices.Clone(s) 복사
slices.BinarySearch(s,값) 이분 탐색
maps.Keys(m) 키를 하나씩
errors.New(글자) 에러 만들기
errors.Is(err,대상) 이 에러인지
errors.As(err,&대상) 이 종류의 에러로 꺼내기
len(s) 길이
cap(s) 담을 수 있는 크기
append(s,값) 뒤에 붙이기. 결과를 다시 받는다
make([]int,길이) 슬라이스, 맵, 채널 만들기
copy(대상,원본) 복사
delete(m,키) 맵에서 지우기
close(ch) 채널 닫기
panic(값) 멈추기
recover() panic 잡기
min(a,b) 작은 값
max(a,b) 큰 값
time.Sleep(시간) 잠깐 쉬기
time.After(시간) 시간이 지나면 알려 주는 채널
time.Now() 지금 시각
time.Since(시각) 지난 시간
time.Millisecond 1밀리초
time.Second 1초
context.Background() 처음 context
context.WithCancel(ctx) 취소할 수 있는 context
context.WithTimeout(ctx,시간) 시간 제한이 있는 context
sync.WaitGroup 고루틴이 끝나기를 기다리기
sync.Mutex 잠그기
sync.Once 한 번만 실행
heap.Init(h) 힙으로 만들기
heap.Push(h,값) 힙에 넣기
heap.Pop(h) 힙에서 꺼내기
bufio.NewReader(os.Stdin) 빠르게 읽기
bufio.NewScanner(os.Stdin) 한 줄씩 읽기
os.Exit(코드) 바로 끝내기
math.MaxInt 가장 큰 정수
math.Sqrt(x) 제곱근
math.Abs(x) 절댓값 (float64)`,
    members: `Error() 에러 내용
Add(n) WaitGroup에 더하기
Done() 끝났다고 알리기
Wait() 모두 끝나기를 기다리기
Lock() 잠그기
Unlock() 풀기
RLock() 읽기용으로 잠그기
RUnlock() 읽기용 잠금 풀기
Do(함수) 한 번만 실행
Scan() 다음 줄 읽기
Text() 읽은 글자
WriteString(글자) 문자열 붙이기
String() 문자열로
Err() 에러 확인
Close() 닫기`,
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
    functions: `printf(형식,값) 형식에 맞춰 출력
scanf(형식,&값) 입력 읽기
puts(글자) 한 줄 출력
putchar(글자) 글자 하나 출력
getchar() 글자 하나 읽기
fgets(버퍼,크기,stdin) 한 줄 읽기
snprintf(버퍼,크기,형식,값) 글자를 버퍼에 쓰기
fopen(경로,"r") 파일 열기
fclose(파일) 파일 닫기
malloc(크기) 메모리 빌리기
calloc(개수,크기) 0으로 채워 빌리기
realloc(포인터,크기) 크기 바꾸기
free(포인터) 돌려주기
strtol(글자,&끝,10) 정수로 바꾸기
strtod(글자,&끝) 소수로 바꾸기
strlen(글자) 길이. \\0은 빼고
strcmp(a,b) 비교. 같으면 0
strncpy(대상,원본,크기) 글자 복사
strchr(글자,찾기) 글자 찾기
strstr(글자,찾기) 문자열 찾기
memcpy(대상,원본,크기) 메모리 복사
memset(대상,0,크기) 메모리 채우기
qsort(배열,개수,크기,비교) 정렬
bsearch(&값,배열,개수,크기,비교) 이분 탐색
abs(x) 절댓값
sqrt(x) 제곱근
isdigit(글자) 숫자인지
toupper(글자) 대문자로
exit(코드) 바로 끝내기
assert(조건) 아니면 멈추기
pthread_create(&t,NULL,함수,인자) 스레드 만들기
pthread_join(t,NULL) 스레드 기다리기
pthread_mutex_lock(&m) 잠그기
pthread_mutex_unlock(&m) 풀기`,
    members: ``,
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
    functions: `std::cout 출력
std::cin 입력
std::getline(std::cin,줄) 한 줄 읽기
std::string 문자열
std::string_view 복사하지 않는 문자열
std::vector 크기가 변하는 배열
std::array 크기가 정해진 배열
std::map 정렬된 맵
std::unordered_map 해시 맵
std::set 정렬된 집합
std::unordered_set 해시 집합
std::pair 값 두 개
std::tuple 값 여러 개
std::optional 없을 수도 있는 값
std::nullopt 값이 없음
std::variant 여러 타입 중 하나
std::stack 스택
std::queue 큐
std::deque 양쪽에서 넣고 빼는 큐
std::priority_queue 우선순위 큐
std::greater 큰 것부터 비교
std::function 함수를 담는 타입
std::sort(v.begin(),v.end()) 정렬
std::find(v.begin(),v.end(),값) 값 찾기
std::find_if(v.begin(),v.end(),λ) 조건으로 찾기
std::count_if(v.begin(),v.end(),λ) 맞는 개수
std::transform(v.begin(),v.end(),out,λ) 하나씩 바꾸기
std::accumulate(v.begin(),v.end(),0) 합
std::reverse(v.begin(),v.end()) 뒤집기
std::lower_bound(v.begin(),v.end(),값) 값 이상이 처음 나오는 곳
std::upper_bound(v.begin(),v.end(),값) 값보다 큰 것이 처음 나오는 곳
std::max(a,b) 큰 값
std::min(a,b) 작은 값
std::abs(x) 절댓값
std::swap(a,b) 바꾸기
std::stoi(글자) 정수로 바꾸기
std::stod(글자) 소수로 바꾸기
std::to_string(값) 문자열로 바꾸기
std::move(값) 옮기기
std::make_unique 주인이 하나인 포인터 만들기
std::make_shared 함께 쓰는 포인터 만들기
std::unique_ptr 주인이 하나인 포인터
std::shared_ptr 함께 쓰는 포인터
std::weak_ptr 세지 않는 포인터
std::async(std::launch::async,λ0) 따로 실행하고 결과 받기
std::thread 스레드
std::jthread 알아서 기다리는 스레드
std::mutex 잠금
std::lock_guard 범위가 끝나면 풀리는 잠금
std::atomic 나눠지지 않는 값
std::runtime_error 실행 중 에러
std::exception 에러의 부모`,
    members: `size() 개수
empty() 비었는지
begin() 처음 위치
end() 마지막 다음 위치
front() 첫 값
back() 마지막 값
push_back(값) 뒤에 넣기
emplace_back(값) 뒤에 바로 만들어 넣기
pop_back() 마지막 지우기
insert(값) 넣기
erase(값) 지우기
clear() 비우기
resize(크기) 크기 바꾸기
reserve(크기) 자리 미리 잡기
at(자리) 범위를 확인하며 꺼내기
find(값) 찾기
contains(값) 들어 있는지
count(값) 개수
first pair의 첫 값
second pair의 둘째 값
push(값) 스택, 큐에 넣기
pop() 지우기. 값은 돌려주지 않는다
top() 스택, 우선순위 큐의 맨 위
substr(시작,길이) 잘라 내기
c_str() C 문자열로
value() optional의 값
value_or(기본값) 없으면 기본값
has_value() 값이 있는지
get() 포인터나 결과 꺼내기
reset() 비우기
lock() 잠그기, weak_ptr 확인하기
join() 스레드 기다리기
what() 에러 내용`,
    snippets: [
      ...cLike,
      ["foreach", "for (const auto& ${item} : ${items}) {\n\t${}\n}", "목록 반복"],
      ["lambda", "[${&}](${args}) { return ${식}; }", "람다"],
      ["class", "class ${Name} {\npublic:\n\t${}\n};", "클래스"],
      ["try", "try {\n\t${}\n} catch (const std::exception& e) {\n\t${}\n}", "에러 처리"],
    ],
  },
};

/** 람다를 쓰는 모양. λ는 인자 하나, λ2는 둘, λ0은 없음, λs는 코틀린의 여러 줄 */
const LAMBDA: Record<string, Record<string, string>> = {
  javascript: { λ: "(${x}) => ${식}", λ2: "(${a}, ${b}) => ${식}", λ0: "() => ${식}" },
  java: { λ: "${x} -> ${식}", λ2: "(${a}, ${b}) -> ${식}", λ0: "() -> ${식}" },
  kotlin: { λ: "${it}", λ2: "${a}, ${b} -> ${식}", λs: "${}" },
  cpp: { λ: "[](const auto& ${x}) { return ${식}; }", λ0: "[] { return ${식}; }" },
};
LAMBDA.typescript = LAMBDA.javascript!;

/** 채워 넣을 말만 자리로 만든다. `&끝`은 `끝`만, `v.begin()`은 `v`만, 숫자는 그대로 둔다 */
const field = (arg: string) =>
  /^[a-z가-힣][\w가-힣]*$/.test(arg) ? `\${${arg}}` : arg.replace(/[가-힣]+|^v(?=\.)|(?<=^\[)[a-z]+$|^[a-z]+(?=\]$)/g, "${$&}");

/** `split(구분) 나누기` 한 줄을 추천 항목으로 바꾼다 */
function parse(line: string, lang: string, type: string): Completion {
  const [, name, args, block, detail] = /^((?:new )?[^\s({]+)(?:\((.*?)\)(?=[ {]))?(?:\{(\S+)\})? (.+)$/.exec(line)!;
  const lambda = (key: string) => LAMBDA[lang]?.[key];
  const fields = args === undefined ? "" : args.split(",").map((a) => lambda(a) ?? field(a)).join(", ");
  const body = (args === undefined ? "" : `(${fields})`) + (block ? ` { ${lambda(block)} }` : "");
  const insert = snippet(name + body);
  return {
    label: name!,
    displayLabel: name + body.replace(/\$\{(.*?)\}/g, "$1").replace("{  }", "{ }"),
    detail,
    type,
    // 이미 괄호가 있으면 이름만 바꾼다
    apply: (view, completion, from, to) => {
      if (!body || /[({]/.test(view.state.sliceDoc(to, to + 1))) view.dispatch(insertCompletionText(view.state, name!, from, to));
      else insert(view, completion, from, to);
    },
  };
}

interface Options {
  /** 문장 어디서나 */
  names: Completion[];
  /** 점 뒤 */
  members: Completion[];
  /** new 뒤 */
  constructors: Completion[];
}
const cache = new Map<string, Options>();
function options(lang: string, assist: Assist): Options {
  const key = `${lang}:${assist}`;
  const cached = cache.get(key);
  if (cached) return cached;
  const dict = dictionaries[lang];
  const result: Options = { names: [], members: [], constructors: [] };
  if (dict) {
    result.names = dict.keywords.split(" ").map((label) => ({ label, type: "keyword" }));
    if (assist === "full") {
      const lines = (text: string) => text.split("\n").filter(Boolean);
      const functions = lines(dict.functions).map((line) => parse(line, lang, "function"));
      const known = new Set(functions.map((f) => f.label));
      result.names = [
        ...result.names.filter((k) => !known.has(k.label)),
        ...functions,
        ...dict.snippets.map(([label, template, detail]) => snippetCompletion(template, { label, detail, type: "text", boost: 1 })),
      ];
      result.constructors = lines(dict.functions).filter((line) => line.startsWith("new ")).map((line) => parse(line.slice(4), lang, "function"));
      result.members = lines(dict.members).map((line) => parse(line, lang, "method"));
    }
  }
  cache.set(key, result);
  return result;
}

export function completionSource(lang: string, assist: Assist) {
  return (context: CompletionContext): CompletionResult | null => {
    const { state, pos, explicit } = context;
    // 주석과 문자열 안에서는 끼어들지 않는다
    if (!explicit && /comment|string/i.test(syntaxTree(state).resolveInner(pos, -1).name)) return null;
    const line = state.doc.lineAt(pos);
    const before = line.text.slice(0, pos - line.from);
    // `주인.이름`을 나눈다. 주인은 `Math`, `System.out`처럼 이름일 때만 안다
    const [, owner = "", dot = "", word = ""] = /([\w$.:]*?)(\?\.|!!\.|\.|::|->)?([\w$]*)$/.exec(before)!;
    if (!word && !dot && !explicit) return null;
    if (/^\d/.test(word) || (dot === "." && (/^\d+$/.test(owner) || owner.endsWith(".")))) return null; // 3.14, 1..5

    const known = options(lang, assist);
    let from = pos - word.length;
    let list = /\bnew +[\w$]*$/.test(before) ? known.constructors : known.names;
    if (dot) {
      const path = owner + dot;
      const own = owner ? known.names.filter((o) => o.label.startsWith(path)) : [];
      if (own.length) from -= path.length;
      list = own.length ? own : known.members;
    }

    const labels = new Set(list.map((o) => o.label));
    const names = new Set<string>();
    if (from === pos - word.length) {
      for (const match of state.doc.toString().matchAll(/[A-Za-z_$][\w$]{2,}/g)) {
        if (match.index + match[0].length !== pos && !labels.has(match[0])) names.add(match[0]);
      }
    }
    if (list.length + names.size === 0) return null;
    return {
      from,
      options: [...list, ...[...names].map((label): Completion => ({ label, type: "variable", boost: dot ? -1 : 0 }))],
      validFor: /^[\w$]*$/,
    };
  };
}
