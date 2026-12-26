let studentName = "Krushna Mali";
let age = 19;
let mathsMarks = 80;
let javaMarks = 85;
let englishMarks = 87;

let totalMarks = (mathsMarks + javaMarks + englishMarks); 

//Total Marks Calculation//

console.log("Total Marks: " + totalMarks);

//Average Marks Calculation//

let averageMarks = (totalMarks / 3);
console.log("Average Marks: " + averageMarks);

//Percentage Marks Calculation//

let percentage = ((totalMarks / 300)*100);
console.log("Percentage Marks: " + percentage);

//Age Permission//

console.log("Age Eligible: " + (age >= 18));

//Each Subject Above 35 Marks Condition//

console.log("Maths Marks: " + (mathsMarks >= 35));
console.log("Java Marks: " + (javaMarks >= 35));
console.log("English Marks: " + (englishMarks >= 35));

//Percentage greater than 40 condition//

console.log("Percentage is greater than 40: " + (percentage > 40));

//All Subjects Passing Criteria//

let subjectPassed = ((mathsMarks >= 35) && (javaMarks >= 35) && (englishMarks >= 35));

    if(subjectPassed){
        console.log("All Subjects: Pass");
    }
    else{
        console.log("All Subjects: Fail");
    }

//At least one subject marks is less than 35 marks//

let leastMarks = ((mathsMarks < 35) || (javaMarks < 35) || (englishMarks < 35));
     
    if(leastMarks){
        console.log("All Subjects: Fail");
    }
    else{
        console.log("All Subjects: Pass");
    }

//Age Eligible//

let isAge = (age >= 18);
console.log("Student Age is less than 18 Years: " + !isAge);

// Increment/Decrement //

let a = 10;

a += 2;
console.log(a);

a -= 4;
console.log(a);

console.log(a++);
console.log(a--);

console.log(++a);
console.log(--a);

//Check operator precedence//

console.log(10 + 5 * 2);       // 20
console.log((10 + 5) * 2);     // 30
console.log(20 - 5 + 3 * 2);   // 21
console.log(2 ** 3 + 4);       // 12