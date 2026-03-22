//โจทย์: https://leetcode.com/problems/longest-common-prefix/

function longestCommonPrefix(strs: string[]): string {
    let prefix = strs[0];
  
    for (let i = 1; i < strs.length; i++) {
      while (!strs[i].startsWith(prefix)) {
        prefix = prefix.slice(0, prefix.length - 1);
  
        if (prefix === "") return "";
      }
    }
  
    return prefix;
  }

  const flower = ["flower", "flow", "flight"];
  const drive = ["drive", "drove", "driven"]; 
  const number = ["one", "two", "three"]; 
  const member = ["buatong", "bonus", "preaw", "goaey", "ponlamai"]; 
  const eat = ["eat", "ate", "eaten"]; 

  console.log(longestCommonPrefix(flower));
  console.log(longestCommonPrefix(drive));
  console.log(longestCommonPrefix(number));   //ทดลองเคสไม่เข้าเงื่อนไข
  console.log(longestCommonPrefix(member));   //ทดลองเคสไม่เข้าเงื่อนไข
  console.log(longestCommonPrefix(eat));   //ทดลองเคสไม่เข้าเงื่อนไข
