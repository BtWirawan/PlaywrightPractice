//โจทย์ https://leetcode.com/problems/two-sum/
    
//step 1 สร้างตัวแปร array main เพื่อเก็บค่า index

//step 2 สร้างตัวแปร i ไว้เก็บค่า ใน forloop แล้วใช้ i.legth (length คือตำแหน่งของ i ใน number[]) เพื่อหาค่าตำแหน่ง index ใน number[] ที่โจทย์ให้

//step 3 สร้างตัวแปร j ไว้เก็บค่า ใน forloop ด้วยเงื่อนไข j=i+1 (J จะเป็นค่าตำแหน่ง index ที่ถัดจาก i 1 ตำแหน่ง) เพื่อหาค่าตำแหน่งใน number

//step 4 นำค่า index i,j ที่ได้เก็บไว้ มารวมกัน

//step 5 น่าคำผลรวมที่ได้ เทียบกับค่า target (ผลรวมตัวเลขที่อยากได้)

//step 6 ถ้าผลรวมไม่ได้ค่าเท่ากับ target ให้กลับไปเริ่มจั้นตอนที่ 2 ใหม่อีกครั้ง

//step 7 ถ้าผลรวมได้ค่าเท่ากับ target ให้ คืนค่า array main ด้วยค่าตำแหน่ง index i และ j

function twoSum(nums: number[], target: number): number[] {
    for(let i=0; i<nums.length; i++){
        for(let j=i+1; j<nums.length; j++){
            if (target == nums[i] + nums[j]) {
                return [i,j]
            }
        }
    }
    return []
};

console.log(twoSum([2, 7, 11, 15], 9));  // [0, 1]
console.log(twoSum([3, 2, 4], 6));       // [1, 2]
console.log(twoSum([3, 3], 6));          // [0, 1]