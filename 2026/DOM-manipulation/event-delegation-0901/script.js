/*

Start with data: const tasks = ["Buy milk", "Walk dog", "Write code", "Call mom"];
Render each task as an <li> inside #list.
Here's the delegation part: instead of attaching a click listener to each <li>, attach one listener to the parent <ul id="list">. When any <li> is clicked, update #status to read "Selected: <task text>".
Use the event object's target to figure out which <li> was actually clicked.

Two new pieces you'll need:

the event object — your handler receives it as a parameter: (event) => {...} (or (e) => {...}). It carries info about what happened.
event.target — the actual element the event originated on (the clicked <li>), as opposed to the element the listener is attached to (the <ul>).

*/

const taskList = document.querySelector("#list");
const currentStatus = document.querySelector("#status");
const tasks = ["Buy milk", "Walk dog", "Write code", "Call mom"];

for (const task of tasks) {
    const taskItem = document.createElement("li");
    taskItem.textContent = task;
    taskList.appendChild(taskItem);
}

taskList.addEventListener("click", (e) => {
    const clickedText = e.target.textContent;
    if (e.target.tagName === "LI") {
        currentStatus.textContent = `Selected: ${clickedText}`
    }
})

/*

Key learning points: 

1. I forgot to declare the variable on the loop again. This time it was a different format because I used the of syntax but it is still the same problem nonetheless.

2. I learned how to use event delegation and bubbling. e.target can represent any child element and can select a property of the child. In this case we selected textContent
and then applied it to the current status. 

3. In event delegation, any child that is acted on can bubble up to the parent. If there is a specific child that we want to act on, then we should use a guard. For example,
we can use a guard on e.target.tagName. Important note is that tagName always returns in all caps. 

Overall impression: I was able to create the loop on page load, which is something we've been practicing during these exercises. Unfortunately, I needed pretty heavy assistance 
with the event delegation, especially with e.target syntax, since that mental model hasn't fully formed yet. I made some progress with it during this exercise, though. e.target
can target any property of the child element. I don't have to memorize every property possible but so long as the mental model is in place, I can search for whatever I need. This was 
a good rep for learning and consolidation. 

*/ 