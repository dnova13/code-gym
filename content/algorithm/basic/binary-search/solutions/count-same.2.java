        // 될 때마다 답을 적어 두고 더 앞을 찾는다
        int lo = 0, hi = nums.length - 1, first = nums.length;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (nums[mid] >= target) {
                first = mid;
                hi = mid - 1;
            } else {
                lo = mid + 1;
            }
        }
        return first;
