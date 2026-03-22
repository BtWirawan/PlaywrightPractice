function checkAge(age: number): void { 

    if (age <= 0) {
    console.log("อายุไม่ถูกต้อง");
    }
    if (age < 13) {
    console.log("เด็ก");
    } else if (age  <= 17) {
    console.log("วัยรุ่น"); 
    } else if (age <=59){
    console.log("ผู้ใหญ่")
    } else {
    console.log("ผู้สูงอายุ"); 
    }
}
checkAge(-1);   // อายุไม่ถูกต้อง
checkAge(8);   // เด็ก
checkAge(15);  // วัยรุ่น
checkAge(30);  // ผู้ใหญ่
checkAge(0);  // ผู้สูงอายุ