**코드를 여러 파일로 나누고, 다른 파일이나 라이브러리의 것을 가져다 쓰는 것.** 이름이 겹치지 않게 하고, 밖에 보여 줄 것만 고릅니다.

## 가져오기

| 언어 | 이름 하나 | 별명 붙이기 |
|---|---|---|
| Kotlin | `import kotlin.math.sqrt` | `import java.util.Date as OldDate` |
| Java | `import java.util.List;` | 없음. 전체 이름을 씀 |
| Go | `import "strings"` | `import str "strings"` |
| Python | `from math import sqrt` | `import numpy as np` |
| TypeScript, JavaScript | `import { join } from "node:path"` | `import { join as j } from "node:path"` |
| C | `#include <math.h>` | 없음 |
| C++ | `#include <cmath>` | `namespace fs = std::filesystem;` |

## 내보내기

| 언어 | 밖에서 보이게 | 감추기 |
|---|---|---|
| Kotlin | 기본이 공개 | `private`, `internal` |
| Java | `public class` | 아무것도 안 적으면 같은 패키지만 |
| Go | 대문자로 시작 | 소문자로 시작 |
| Python | 모두 보임 | 이름 앞에 `_`(약속일 뿐) |
| TypeScript, JavaScript | `export function f()` | `export`를 안 붙임 |
| C | 헤더 파일에 선언 | `static` |
| C++ | 헤더 파일에 선언 | 이름 없는 `namespace { }` |

## 파일과 폴더의 규칙

| 언어 | 규칙 |
|---|---|
| Kotlin | 파일 맨 위에 `package`. 파일 이름은 자유 |
| Java | 공개 클래스 이름 = 파일 이름, 패키지 = 폴더 |
| Go | 폴더 하나가 패키지 하나. 같은 폴더의 파일은 서로 그냥 보임 |
| Python | 파일 하나가 모듈 하나. 폴더는 패키지 |
| TypeScript, JavaScript | 파일 하나가 모듈 하나. 내 파일은 `"./price.js"`처럼 `./`로 시작 |
| C, C++ | 선언은 `.h`, 내용은 `.c`나 `.cpp`. 따로 컴파일한 뒤 합침 |

## 헤더가 필요한 이유 (C, C++)

`#include`는 **그 파일의 글자를 그대로 붙여 넣는 것**입니다. 두 파일이 같은 헤더를 부르면 같은 내용이 두 번 붙을 수 있어서, 한 번만 들어가게 막습니다.

- **C, C++의 헤더에는 보호 장치를 둡니다.** `#ifndef POINT_H`, `#define POINT_H`, `#endif`로 감싸거나 맨 위에 `#pragma once`를 적습니다.

## 자주 하는 실수

- **두 파일이 서로를 가져오면 꼬입니다.** 함께 쓰는 것을 세 번째 파일로 옮깁니다.
- **Java의 `import java.util.*`는 하위 패키지까지 가져오지 않습니다.** `java.util.function`은 따로 적습니다.
- **Go에서 쓰지 않는 `import`는 컴파일 에러입니다.**
- **Go에서 서로를 부르는 패키지는 컴파일되지 않습니다.**
- **Python에서 파일을 가져오면 그 파일의 코드가 모두 실행됩니다.** 직접 실행할 때만 돌 코드는 `if __name__ == "__main__":` 아래에 둡니다.
- **Python에서 내 파일 이름을 `random.py`로 지으면 표준 모듈 대신 내 파일을 가져옵니다.**
- **JavaScript, TypeScript에서 `import x from`과 `import { x } from`은 다릅니다.** 앞의 것은 `export default`를 가져옵니다.
- **C에서 함수를 두 헤더에 정의하면 "multiple definition" 에러가 납니다.** 헤더에는 선언만 둡니다.
- **C++의 헤더에 `using namespace std;`를 적으면 그 헤더를 부르는 모든 파일에 퍼집니다.**
