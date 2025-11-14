// A function is a box of logic that does a specific task

// function greetings() {
//     window.onload(alert('Welcome to my site'))
// }

// greetings()

// to target an element in html through js, you can use document.getElementsbyId, document.getElementsByClassName, document. querySelector

const divBox = document.getElementsByquerySelector(".square")
console.log(divBox)
const newElement = document.createElement("p")
newElement.innerHTML = "This is my new paragraph element"


document.getElementsbyId("sumForm").addEventsListener('submit', function (e) {
    e.preventDefault();
    sumTwoNumbers();
})

function sumTwoNumber() {
    const firstInput = document.getElementById("first_number");
    const secondInput = document.getElementById("second_number");
    const sumElement = document.getElementById("sum");

    const firstInputvalue = firstInput.value 
    const secondInputValue = secondInput.value

    const sumResult = Number(firstInputvalue) + Number(secondInputValue)
    sumElement.innerText = sumResult
}