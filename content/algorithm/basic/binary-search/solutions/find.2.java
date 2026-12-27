        // 끝을 포함하지 않는 범위로 target 이상이 처음 나오는 자리를 찾는다
        int lo = 0, hi = nums.length;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (nums[mid] < target) lo = mid + 1;
            else hi = mid;
        }
        return lo < nums.length && nums[lo] == target ? lo : -1;
