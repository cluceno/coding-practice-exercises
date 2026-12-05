/* 

Write a recursive function sumNested(arr) that sums all the numbers in an array, including numbers inside nested arrays (arrays within arrays, to any depth).

*/ 

function sumNested(arr) {
    if (!Array.isArray(arr)) return [];

    let sum = 0;

    for (const n of arr) {
        if (!Array.isArray(n)) {
            sum += n;
        } else {
            sum += sumNested(n);
        }
    };

    return sum;

}

console.log(sumNested([1, 2, 3]))              // 6
console.log(sumNested([1, [2, 3], 4]))         // 10
console.log(sumNested([1, [2, [3, 4]], 5]))    // 15   (nested deeper)
console.log(sumNested([[1], [2], [3]]))        // 6
console.log(sumNested([]))                     // 0
console.log(sumNested([1, [], 2]))             // 3    (empty nested array)

/*

Key learning points: 

1. A recursive function calls itself. It winds down all the way to the base case and stores all of the unresolved portions in the stack. Once it reaches the base case, the answer is handed back via
bubbling all the way to the top. This is the stack model and it is last in first out. 

2. The recursive case calls itself and then combines the result with it's own work. 

Overall impression: I really struggled with the rescursive function on this one. To add the sum up with the pending result of the recursion, was difficult for me to arrive at. I had to be given 
a strong clue to get the solution. This is only one iteration of this problem and I will definitely need more reps to get it in other contexts. However, it was a great exercise to build the mental model.  

*/ 