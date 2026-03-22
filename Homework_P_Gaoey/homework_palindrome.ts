// //โจทย์: https://leetcode.com/problems/palindrome-number/

function isPalindrome(x: number): boolean {
    const str = String(x)
  
    // Step 1 - แยกเป็นตัวอักษรทีละตัว
    const splitted = str.split("")
  
    // Step 2 - กลับด้าน array
    const reversedArray = splitted.reverse()
  
    // Step 3 - รวมกลับเป็น string
    const reversed = reversedArray.join("")
  
    // Step 4 - เปรียบเทียบ
    return str === reversed
  }
  
  console.log(isPalindrome(121))   // true
  console.log(isPalindrome(-121))  // false
  console.log(isPalindrome(10))    // false