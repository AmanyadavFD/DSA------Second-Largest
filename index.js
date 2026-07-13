/*
    Second Largest
    Learn how to write code to find the second largest element in a list or array. Improve your understanding of comparisons and iterations in arrays.
*/

// const arr = [4,9,0,2,8,7,1];

// function largestNumber(arr){
//     let largestNum = arr[0];

//     for(let i = 0; i < arr.length;i++){
//         if(arr[i] > largestNum){
//             largestNum = arr[i];
//         }
//     }
//     return largestNum;
// }
// const output = largestNumber(arr);

// function secondLargest(arr){
   
//     let secondLargestNum = arr[0] ;
//     for(let i = 0; i < arr.length;i++){
//         if(arr[i] > secondLargestNum && arr[i] < output){
//             secondLargestNum = arr[i];
//         }
//     }
//     return secondLargestNum;
// }

// console.log(output);

// console.log(secondLargest(arr));

/*
A Better Approach (One Loop)

    solution loops twice:

    Find the largest.
    Find the second largest.


*/

// const arr = [4,9,0,2,8,7,1];
// const arr = [10,2];
// const arr = [0];
const arr = [10,20,20];
function secondLargestFun(num){
    if(num.length < 2) return  null;
    let largest = -Infinity;
    let secondLargest = -Infinity;

    for(let i = 0; i < num.length;i++){
        if(arr[i] > largest){
            secondLargest = largest;
            largest = num[i];
        }else if(arr[i] > secondLargest && num[i] !== largest){
            secondLargest = arr[i];
        }
    }
    return {secondLargest, largest};
}
console.log(secondLargestFun(arr))