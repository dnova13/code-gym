"""표와 그래프를 실행 결과 폴더에 저장한다."""
import json
import os

MAX_ROWS = 50
_count = 0


def next_path(ext):
    global _count
    _count += 1
    folder = os.environ.get("CG_OUT", ".")
    return os.path.join(folder, f"artifact-{_count:02d}.{ext}")


def display(*objects):
    """DataFrame과 Series는 표로, 나머지는 글자로 보여준다."""
    import pandas as pd

    for obj in objects:
        if isinstance(obj, pd.Series):
            obj = obj.to_frame()
        if not isinstance(obj, pd.DataFrame):
            print(obj)
            continue
        head = obj.head(MAX_ROWS)
        table = {
            "columns": [str(c) for c in head.columns],
            "index": [str(i) for i in head.index],
            "rows": [[str(v) for v in row] for row in head.itertuples(index=False)],
            "total": len(obj),
        }
        with open(next_path("json"), "w", encoding="utf-8") as f:
            json.dump(table, f, ensure_ascii=False)
