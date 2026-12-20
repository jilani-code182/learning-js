// TOPIC: -----------------------------------------------------------------

// - What is DOM ?
// - Accessing Element
// - Content Manipulation
// - Attribute Manipulation 
// - Style Manipulation 
// - Dynamic DOM Manipulation



// What is DOM ?: ----------------------------------------------------------------
// Dom is a representation of html documnet in the form of nodes. 
// Each element is a node
// They are arranged in a hierarchical form/tree structure
// Any node can be accessed and manipulated 
// Accessing and manipulation dom nodes is called DOM Manipulation



// Accessing Elements: -----------------------------------------------------------

// 1. getElementById()
// 2. getElementsByClass()
// 3. querySelectorAll()
// 4. querySelectorAll()


// 1. getElementById()
let heading = document.getElementById("heading")
console.log(heading)

// 2. getElementsByClass()
let paragraph = document.getElementsByClassName("para")
console.log(paragraph)

// 3. querySelector()
let div = document.querySelector("div")
console.log(div)

// 4. querySelectorAll()
let div2 = document.querySelectorAll("div")
console.log(div2)



// Manipulationg Content: --------------------------------------------------------

// 1. innerHTML
// 2. innerText
// 3. textContent

heading.innerHTML = "<h1>Sagarmatha</h1>"
// heading.innerText = "Jilani"
// heading.textContent = "Sanepa"



// Manipulating Attribute: ---------------------------------------------------------

// 1. setAttribute(attribute-name, new-attribute-value)
// 2. getAttribute(attribute-name)
// 3. removeAttribute(attribte-name)


let link = document.querySelector("a")
let attr = link.getAttribute("href")
console.dir(link)
console.log(attr)

link.setAttribute("href", "https://www.youtube.com")
console.log(link.getAttribute("href"))

link.removeAttribute("href")


// Style Manipulation: ----------------------------------------------------------------

// 1. Dot notation 
// 2. classList.add()
// 3. classList.remove()
// 4. classList.toggle()


// 1. Adding styles through dot notation
button = document.querySelector("button")
button.style.color = "red"
button.style.fontFamily="Arial"
button.style.backgroundColor="Green"

// 2. Adding class
h5 = document.querySelector("h5")
h5.classList.add("design")

// 3. Removing class
paragraph[0].classList.remove("para")

// 4. Toggling class
heading.classList.toggle("design")



// Dynamic DOM Manipulation: ---------------------------------------------------------

// 1. createElement()
// 2. appendChild() or append()
// 3. prepend()
// 4. removeChild()


// 1. createElement()
h3 = document.createElement("h3")

// 2. append()
document.body.append(h3)
h3.textContent = "Append"
console.log(h3)

// 3. prepend()
p = document.createElement("main")
p.innerHTML = "<h4>Prepend</h4>"
document.body.prepend(p)

// 4. remove()
a = document.querySelector("a")
a.remove()



