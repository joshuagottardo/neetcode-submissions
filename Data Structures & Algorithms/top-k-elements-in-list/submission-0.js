class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {

        const frequency = new Map();

        for(let i=0; i<nums.length; i++){
            frequency.set(nums[i], (frequency.get(nums[i]) ?? 0 ) + 1 );
        }

        const buckets = []

        frequency.forEach((frequency, number) => {
            if(!buckets[frequency]){
                buckets[frequency] = []
            }
            buckets[frequency].push(number);
        });

        const result = [];

        for (let i = buckets.length - 1; i > 0; i--) {
            if (!buckets[i]) continue; 
            for (let j = 0; j < buckets[i].length && result.length < k; j++) {
                result.push(buckets[i][j]);
            }
        }

        return result;

    }
}
