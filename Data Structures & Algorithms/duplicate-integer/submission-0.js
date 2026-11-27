class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        if (!nums.length) return false;
        const set = new Set();
        for (const num of nums) {
            if (set.has(num)) return true;
            set.add(num);
        }
        return false;
    }
}
