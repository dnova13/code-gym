import pandas as pd

orders = pd.DataFrame({
    "월": ["1월", "1월", "2월", "2월", "2월"],
    "매장번호": [1, 2, 1, 2, 9],
    "매출": [10, 20, 30, 40, 5],
})
stores = pd.DataFrame({"매장번호": [1, 2, 3], "매장": ["서울", "부산", "대전"]})

# 왼쪽을 모두 남기고 잇는다. validate: 오른쪽 키가 겹치면 오류
joined = orders.merge(stores, on="매장번호", how="left", validate="many_to_one")
joined["매장"] = joined["매장"].fillna("모름")
display(joined)

# 가로로 펼치기. 없는 자리는 0
wide = joined.pivot_table(index="월", columns="매장", values="매출", aggfunc="sum", fill_value=0)
display(wide)

# 다시 세로로
display(wide.reset_index().melt(id_vars="월", value_name="매출"))

# 위아래로 붙이기
more = pd.DataFrame({"월": ["3월"], "매장번호": [1], "매출": [7]})
print(len(pd.concat([orders, more], ignore_index=True)))
