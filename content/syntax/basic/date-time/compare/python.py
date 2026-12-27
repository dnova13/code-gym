from datetime import date, datetime, timedelta, timezone

day = date(2026, 1, 30)
print(day + timedelta(days=3))
print(day.strftime("%A"))  # 요일 이름
print(day.strftime("%Y/%m/%d"))

end = datetime.strptime("2026-03-01", "%Y-%m-%d").date()
print(end > day)
print((end - day).days)  # 빼면 기간이 나온다

start = datetime(2026, 1, 30, 9, 0, tzinfo=timezone.utc)
print((start + timedelta(minutes=90)).isoformat())
