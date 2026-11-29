class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        let lookupTable = new Map();

        for(let i=0; i<nums.length; i++){
            const difference = target - nums[i];
            if(lookupTable.has(difference)){
                return [i, lookupTable.get(difference)];
            } else {
                lookupTable.set(nums[i], i);
            }
        }
    }
}
