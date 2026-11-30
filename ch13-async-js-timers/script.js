// ASYNC JS
// TIMERS:
// - setTimeout()
// - setInterval()
// - clearTimeout()
// - clearInterval()


// setTimeout() : --------------------------------------------------------------

console.log("Hello")

setTimeout(()=>{
    console.log("This will run after 2 second")
}, 2000)

console.log("This is the last line")


// Output: 
// Hello
// This is the last line
// This will run after 2 second



console.log("One")

setTimeout(()=>{
  console.log("Two")
})

console.log("Three")

// Output: 
// One
// Three
// Two

//Note: _____________________________________________________________________________________
// Two is printed at last even if time delay is not provided
// This is because: 
// JavaScript doesn't simply execute code from top to bottom when asynchronous operations are involved.
// It executes:
// 1. Synchronous code first.
// 2. Asynchronous callbacks later, when they're ready to execute and the call stack is clear.
// ____________________________________________________________________________________________



// setInterval() :-----------------------------------------------------

console.log("Hello")

console.log("What's up")

setInterval(()=>{
  console.log("Interval")
}, 2000)



// clearTimeout(): ----------------------------------------------------------

console.log("My name is jilani")

timer = setTimeout(()=>{
    console.log("I study JS")
}, 2000)

clearTimeout(timer)

console.log("End line")


//--Output:
// My name is jilani
// End line




// clearInterval() : ---------------------------------------------------------

console.log("Apple")
orange = setInterval(()=>{
    console.log("Orange")
}, 1000)
console.log("Mango")

clearInterval(orange)

// --Output:
// Apple
// Mango


