
//PRACTICING SOME QUESTIONS

//Q1. What is the difference between innerText() and textContent()? -----------------------------

//-->Answer:
// innerText : cannot show the hidden content inside the element
// textContent : can show hidden text inside it 

//For eg: 
p = document.querySelector("p")
console.log(p.innerText)
console.dir(p)

s=document.querySelector("span")
s.setAttribute("hidden", "true")
console.log(s)
console.log(p.innerText)

body = document.querySelector("body")
console.log(body.innerText)


//Q2. What does createElement return?
//--> A node.

//For eg:
h1 = document.createElement("h1")
h1.textContent = "New H1"
console.log(h1)             //<h1>New H1</h1>



//Q3. How do you change the background color of an element?

//-->Answwer: 
//By manipulating the style property 
// By assigning color to 'background' property using 'setAttribute()' or accessing through dot notation.

//For eg: 
p.style.backgroundColor = "red"
//Or,
p.setAttribute("style", "background:green")



//Task1:  Select the p element and replace its content by [<b> Updated </b> by JS] ----------------------
p.innerHTML = "<b> Updated </b> by JS"
console.log(p)
console.log(p.textContent)


//Task2:  Get the value of src of img element -------------------------------------------------------------
img = document.querySelector("img")
// console.log(img.getAttribute("src"))
//Or,      
console.log(img.src)      


//Task3:  Change the image of the img tag throgh JS
// img.src = "https://plus.unsplash.com/premium_photo-1797027685828-dec4e2270756?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
//Or
img.setAttribute("src","https://plus.unsplash.com/premium_photo-1797027685828-dec4e2270756?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D")


//Task4:  Change the href of a link
link = document.querySelector("a")
// link.setAttribute("href","https://www.facebook.com/")
//Or, 
link.href="https://www.facebook.com"
console.log(link)


//Task5:  Show a text as small info when hovered on the div
div = document.querySelector("div")
div.title="Javascript by Jilani, JJ"


//Task6: Remove disable attribute form the button
button = document.querySelector("button")
button.removeAttribute("disabled")
console.log(button)


//Task7: Remove a child form an element
body.removeChild(link)


//Task8: Create some list items and add it to the eixsting itmes
item1=document.createElement("li")
item2=document.createElement("li")
item3=document.createElement("li")
item1.textContent="Facebook"
item2.textContent="TikTok"
item3.textContent="Instagram"
ol = document.querySelector("ol")
ol.appendChild(item1)
ol.appendChild(item2)
ol.appendChild(item3)
ol.prepend(item1)
ol.prepend(item2)
ol.prepend(item3)


//Task9: Create a img element and add it at the top of the div
img2 = document.createElement("img")
img2.setAttribute("placeholder", "source")
img2.src = "https://images.unsplash.com/photo-1786426118386-bf1d44b6ba21?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
img2.height = "500"
div.prepend(img2)


//Task10: Delete the first item form the list
ol.removeChild(item1)


//Task11: Add highlight class to every second item in the list
li = document.querySelectorAll("li:nth-Child(even)")
li.forEach((element)=>{
    element.setAttribute("class", "highlight")
})

//Or,

li.forEach((element)=>{
    element.classList.add("highlight")
})

console.log(li)



//Task12: Set the font size of all p element to 20px
paraList = document.querySelectorAll("p")
paraList.forEach(function(element){
    element.style.fontSize = "8px"
})

console.log(paraList)














