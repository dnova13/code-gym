        // 될 때마다 답을 적어 두고 더 작은 쪽을 찾는다
        int lo = Arrays.stream(pages).max().getAsInt();
        int hi = Arrays.stream(pages).sum();
        int best = hi;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (daysNeeded(pages, mid) <= d) {
                best = mid;
                hi = mid - 1;
            } else {
                lo = mid + 1;
            }
        }
        return best;
