/*

Write a function curry(fn) that takes a function expecting a fixed number of arguments, 
and returns a version that can be called with its arguments one at a time (or in groups), only running the original once all arguments are supplied.

*/

function curry(fn) {

    function collect(argsSoFar) {
        return function(...newArgs) {
            const combined = [...argsSoFar, ...newArgs];
            if (combined.length === fn.length) {
                return fn(...combined);
            } else {
                return collect(combined);
            }
        }
    }
    
    return collect([]);
}

function add(a, b, c) {
  return a + b + c;
}

const curriedAdd = curry(add);
 
console.log(curriedAdd(1)(2)(3));     // 6   (one at a time)
console.log(curriedAdd(1, 2)(3));     // 6   (grouped)
console.log(curriedAdd(1)(2, 3));     // 6
console.log(curriedAdd(1, 2, 3));     // 6   (all at once)

/*

Key learning points: 

1. This is a closure and recursion pattern. To start the recursion you define a function, in this case collect, and then return an anonymous function to pass in the parameter. Then you return the collect function to start off the recursion. 

2. You can use the rest params to pass in the args. 

Overall impression: This one was difficult. I needed to go through this slowly to understand it. I will need a few more reps on this kind of exercise to consolidate it. 

*/ 