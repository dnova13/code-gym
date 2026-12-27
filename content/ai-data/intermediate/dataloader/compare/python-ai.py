import torch
from torch.utils.data import DataLoader, Dataset, TensorDataset


class Scores(Dataset):
    """줄마다 (공부 시간, 잠) → 합격 여부"""

    def __init__(self, rows):
        self.rows = rows

    def __len__(self):
        return len(self.rows)

    def __getitem__(self, i):
        *features, label = self.rows[i]
        return torch.tensor(features, dtype=torch.float32), label


rows = [(h, 8 - h, int(h > 3)) for h in range(7)]
data = Scores(rows)
print(len(data), data[4])

torch.manual_seed(0)
loader = DataLoader(data, batch_size=3, shuffle=True)
for epoch in range(2):
    for x, y in loader:  # 에폭마다 순서가 달라진다
        print(epoch, tuple(x.shape), y.tolist())

print("묶음 수", len(loader), "/ 버리면", len(DataLoader(data, batch_size=3, drop_last=True)))

# 이미 텐서라면
pairs = TensorDataset(torch.arange(4.0), torch.arange(4))
print(pairs[1])
