// twoSum solves for unsorted arrays using a hash map.
// Time: O(n), Space: O(n)
// console.log(twoSum([7, 15, 2, 11], 9));
function twoSum(nums: number[], target: number): number[] | null {
  const seen = new Map<number, number>(); //
  for (let i = 0; i < nums.length; i++) {
    const j = seen.get(target - nums[i]);  // round 1: 9 - 7 = 2, round 2: 9 - 15 = -6, round 3: 9 - 2 = 7
    if (j !== undefined) {
      return [j, i]; // 0, 2
    }
    seen.set(nums[i], i); // round 1: key: 7, value: 0, round 2: key: 15, value: 1
  }
  return null;
}

// twoSumSorted solves for sorted arrays using two pointers.
// Returns 1-indexed indices (LeetCode 167 style).
// Time: O(n), Space: O(1)
function twoSumSorted(nums: number[], target: number): number[] | null {
  let left = 0;
  let right = nums.length - 1;
  while (left < right) {
    const sum = nums[left] + nums[right];
    if (sum === target) {
      return [left + 1, right + 1];
    } else if (sum < target) {
      left++;
    } else {
      right--;
    }
  }
  return null;
}

// twoSumSortedBrute solves for sorted arrays using brute force.
// Time: O(n^2), Space: O(1)
function twoSumSortedBrute(nums: number[], target: number): number[] | null {
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] + nums[j] === target) {
        return [i + 1, j + 1];
      }
    }
  }
  return null;
}

console.log("=== Unsorted (Hash Map) ===");
console.log(twoSum([2, 7, 11, 15], 9));  // [0, 1]
console.log(twoSum([3, 2, 4], 6));       // [1, 2]
console.log(twoSum([3, 3], 6));           // [0, 1]

console.log("=== Sorted (Two Pointers) ===");
console.log(twoSumSorted([2, 7, 11, 15], 9));  // [1, 2]
console.log(twoSumSorted([2, 3, 4], 6));        // [1, 3]
console.log(twoSumSorted([-1, 0], -1));          // [1, 2]

console.log("=== Sorted (Brute Force) ===");
console.log(twoSumSortedBrute([2, 7, 11, 15], 9));  // [1, 2]
console.log(twoSumSortedBrute([2, 3, 4], 6));        // [1, 3]
console.log(twoSumSortedBrute([-1, 0], -1));          // [1, 2]
