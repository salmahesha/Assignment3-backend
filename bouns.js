/**
 * @param {number[]} nums
 * @return {number}
 */
var majorityElement = function(nums) {
    let elements = {};
    for (let index = 0; index < nums.length; index++) {
        let num = nums[index];
        if (elements[num] !== undefined) {
            elements[num]++;
        } else {
            elements[num] = 1;
        }
    }

    for (const key in elements) {
        if(elements[key] > nums.length / 2){
            let majorEle =+key;
            return majorEle;
        }
    }
};
console.log(majorityElement([3,2,3]));
