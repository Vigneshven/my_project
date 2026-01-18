/* 2. how to write inside the element or how to know what written inside */

// innerHTML  - to write html code inside the element.It overlap the previous content


let boxes = document.getElementsByClassName("box")


// boxes[0].innerHTML = `<h1> I am box1</h1>
// <p>we are coming from js file</p>
// <button>get started</button>`

// boxes[1].innerHTML = `<h1> I am box2</h1>
// <p>we are coming from js file</p>
// <button>get started</button>`


// boxes[2].innerHTML = `<h1> I am box3</h1>
// <p>we are coming from js file</p>
// <button>get started</button>`


// innerText - it consider anything written inside as text.to write text inside the element.It overlap the previous content

// boxes[0].innerText = `I am box1`

// boxes[1].innerText =`i am box2`

// boxes[2].innerText = `I am box3`

/* target the first card and print whats is written inside that*/

// let firstbox = document.querySelector(".box")
// console.log(firstbox.innerText);
// console.log(firstbox.innerHTML);



/* 3. how to style  */

let firstboxes = boxes[0]
console.log(firstboxes);

firstboxes.style.backgroundColor="red"

// firstboxes.innerHTML = `<h1>I am Box1</h1>
//                         <button>click here</button>`
// firstboxes.style.color="white"

let secondboxes = boxes[1]


secondboxes.style.backgroundColor="green"

secondboxes.innerHTML=`<h1>I am Box2</h1>
<button>click here</button>`
secondboxes.style.color="white"


let thirdboxes = boxes[2]
console.log(thirdboxes)


//how to know the class in a div

console.log(thirdboxes.classList);


//4.how to add / remove class

//how to add class in a div

thirdboxes.classList.add("card")
thirdboxes.classList.add("card1")
console.log(thirdboxes.classList);

//how to remove class in a div

thirdboxes.classList.remove("card1")
console.log(thirdboxes.classList);

//write something inside lastbox and apply css by class

thirdboxes.innerHTML=`<h1>I am Box3</h1>
<p>I am box 3</p>
<button>click here</button>`


// how to create element

let div = document.createElement("div")

div.innerText="hello i am vignesh"

div.style.color="red"

div.classList.add("circle")

// secondboxes.after(div) -- it will come after the element
// secondboxes.before(div) -- it will come before the element
secondboxes.append(div) 
// -- it will add inside the container
// secondboxes.prepend(div) -- it will add inside the container at the end

let ol = document.querySelector("#ol")
let subject = ["html","css","js","reactjs"]

subject.map((ele)=>{
    let li = document.createElement("li")
    li.innerText = ele 
    ol.append(li)
})