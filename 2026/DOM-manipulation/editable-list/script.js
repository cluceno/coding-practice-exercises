/*

Start with data: const items = ["Milk", "Eggs", "Bread"];
Render each item as an <li> containing the item's text (in a <span>) and an "Edit" button.
When "Edit" is clicked: replace that item's text with an <input> pre-filled with the current text, and change the button to say "Save".
When "Save" is clicked: take the input's value, put it back as the text (in the span), and change the button back to "Edit".
Use event delegation (one listener on the <ul>).

*/

const items = ["Milk", "Eggs", "Bread"];
const list = document.querySelector("#list");

for (const item of items) {
    const li = document.createElement("li"); 

    //Create li text and append to li
    let listText = document.createElement("span"); 
    listText.textContent = item; 
    li.appendChild(listText);

    //Add buttons
    const button = document.createElement("button");
    button.textContent = "Edit";

    li.appendChild(button);

    //append to ul
    list.appendChild(li);
}

list.addEventListener("click", (e) => {
    if (e.target.tagName !== "BUTTON") return; // guard clause

    const button = e.target;
    const li = button.parentElement;

    if (button.textContent === "Edit") {
        const span = li.querySelector("span");
        const input = document.createElement("input");

        span.replaceWith(input);
        button.textContent = "Save";
    } else {
        const input = li.querySelector("input");
        const span = document.createElement("span");

        span.textContent = input.value;
        input.replaceWith(span);
        button.textContent = "Edit";
    }
});

/* 

Key learning points: 

1. For event bubbling, if you want to have the right target, make sure to have the correct guard clause. 

2. On this exercise, to target the specific li element, we use the e.target or button's parentElement. 

3. querySelector searches for the first element in the document that matches. So if you were selecting the third
element using querySelector, it wouldn't work. 

4. To 

*/ 