var twoSum = function(nums, target) {
    let map = new Map();
    let result;
    nums.forEach((num,i)=>{
        let complement = target-num;
        if(map.has(complement)){
            result= [map.get(complement),i]
        }
        map.set(num,i)
    })
    return result;
};
