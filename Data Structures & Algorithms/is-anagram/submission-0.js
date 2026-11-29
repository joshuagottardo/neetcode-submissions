class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {

        // check uguaglianza lunghezze (O(1))
        if(s.length !== t.length){
            return false;
        }

        let frequencyMap = new Map();

        for(const char of s){
            frequencyMap.set(char, (frequencyMap.get(char) ?? 0) + 1); 
        }

        for(const char of t){
            if(frequencyMap.get(char) === undefined || frequencyMap.get(char) === 0){
                return false;
            } else {
                frequencyMap.set(char, frequencyMap.get(char) - 1);
            }
        }
        
        return true;

    }
}
