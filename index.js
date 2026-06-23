// Add two Numbers 
function AddTwoNumbers(A , B){
    return A + B;
}
console.log(AddTwoNumbers(5 , 5));

// Find if the conditions are obeyed or not?

function Is_Valid(A,B){
    return(A<10 && A>B);
}
console.log(Is_Valid(11,15));


// .Check the conditions 
// You are given two numbers A� and B�. You need to do the following checks: 
// 1. 
// if both are divisible by 10 console true. 
// 2. 
// 3. 
// if both are not divisible by 10 console false. 
// if one of them only is divisible by 10 console true.

function Check(A , B){
    return (A%10==0 || B%10==0 )
}
console.log(Check( 20 , 40));

// Find the first digit of a 4 digit number


function First_Digit(N){
    return Math.floor(N/1000);
}

console.log(First_Digit(9389));

// Find the last digit of a 4 digit number

function Last_Digit(N){
    return N% 10;
}
console.log(Last_Digit(3338));

// Find the remainder

function Find_the_remainder(A,B){
    return B % A;
}
console.log(Find_the_remainder(4 , 20));

// Multiply two Numbers 

function Multiply_two_number( A , B){
    return A*B;
}
console.log(Multiply_two_number(8, 9));


//  Marks Calculator 

function Sum( A , B , C){
    return A+B+C;
}
function Average(A,B,C){
    return(A+B+C)/3;
}
console.log(Sum (50, 20, 100));
console.log(Average(50, 20 , 100));