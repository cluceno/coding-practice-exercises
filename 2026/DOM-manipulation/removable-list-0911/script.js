/* 

Start with data: const items = ["Apple", "Banana", "Cherry", "Date"];
Render each item as an <li> inside #items. Each <li> should contain the item's text and a delete button (e.g. text "×" or "delete").
Clicking a delete button removes that <li> from the list.
After any removal, update #count to show the current number of items ("Items: 3", etc.).
Use event delegation — one listener on the <ul>, not a listener per button.

*/ 

const items = ["Apple", "Banana", "Cherry", "Date"];
const list = document.querySelector("#items");
const count = document.querySelector("#count");

for (item of items) {
    const listItem = document.createElement("li");

    //create text
    const label = document.createElement("span");
    label.textContent = item
    listItem.appendChild(label);

    //create button 
    const button = document.createElement("button");
    button.textContent = "x";
    listItem.appendChild(button);

    //append listItem with label and button to list
    list.appendChild(listItem);
}

// add functionality to buttons using event delegation 

list.addEventListener("click", (e) => {
    if (e.target.tagName === "BUTTON") {
        e.target.parentElement.remove();

        //adjust count 
        count.textContent = `Items: ${list.children.length}`;
    }
})


/* 

Key learning points: 

1. You can create a list item that contains multiple or nested elements. In this situation a li contains
a label, which is the text, and a button.

2. textContent is destructive and destroys all the children. It is important to keep this in mind and wrap it in a container such as 
label or button. You can then append both elements to the parent element. 

3. tagName always returns in all caps 

4. Some new tools I used: 
    document.createTextNode("put text here ") - creates a text node that can be inserted in an element 
    e.target.parentElement selects the parent element of the thing that was clicked. In this situation, the button was clicked
        so the li was deleted 
    e.target.closest("li") looks for the closest li parent relative to the e.target 

5. .remove deletes a selected element

Overall impression: There were a number of things that I didn't know that this exercise taught me. 

- textContent is destructive so it is important to keep elements safe if you are going to use it 
- when using event delegation, naming is not always exact and is needs to be flexible. For example, you can use parentElement or closest. 

I would not have been able to complete this exercise without guidance. There were too many tools I didn't know about or know how to use. I still 
need more practice with DOM manipulation, especially event delegation. I'm not sure that I will get this right the next time independently. I proabably 
need a few more reps before I am confident with some of these concepts. 

*/ 