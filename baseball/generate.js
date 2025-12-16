/**
 * 난수를 생성하는 함수.
 * */
function generateNumbers () {
    const nums = [];
    while(nums.length < 5){
        const n = Math.floor(Math.random() * 10);
        nums.push(n);
    }
    return nums;
}
module.exports = {generateNumbers};