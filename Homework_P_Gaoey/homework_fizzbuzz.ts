//โจทย์: https://leetcode.com/problems/fizz-buzz/

function fizzBuzz(n: number): string[] {    

    let result = [] // กำหนดตัวแปรเป็น array 
  
    for (let i = 1; i <= n; i++) {
      if (i % 3 == 0 && i % 5 == 0) {
        result.push("FizzBuzz")
      } else if (i % 3 == 0) {
        result.push("Fizz")
      } else if (i % 5 == 0) {
        result.push("Buzz")
      } else {                    //ถ้าไม่เข้าเงื่อนไขใดๆ เลย 
        result.push(String(i))
      }
    }
  
    return result
  }

  console.log(fizzBuzz(3))