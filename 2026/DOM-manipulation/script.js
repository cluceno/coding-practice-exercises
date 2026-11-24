/* 

When the form is submitted, validate the three fields and show the result in #message:
username — at least 3 characters
email — must contain an @
password — at least 6 characters
If all valid → #message shows "Signup successful!"
If any invalid → #message lists what's wrong (e.g. "Username too short. Email invalid.")
Prevent the form from actually submitting (which would reload the page) — this is the key form-handling mechanic.

*/ 

const form = document.querySelector("#signup");
const username = document.querySelector("#username");
const email = document.querySelector("#email");
const password = document.querySelector("#password");
const message = document.querySelector("#message");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    let errors = [];

    if (username.value.length < 3) errors.push("Username too short.");
    if (!email.value.includes("@")) errors.push("Email Invalid.");
    if (password.value.length < 6) errors.push("Password too short.");

    if (errors.length === 0) {
        message.textContent = "Signup successful!";
    } else {
        message.textContent = errors.join(" ";
    }
})

/*

Key Learning Points: 

1. e.preventDefault() helps handle the default behavior to submit the form somewhere 

2. When building a string, the mental model is build it through an array. 

3. Remember that .value property to manipulate input from a form. 

4. The event that we're looking for here is "submit". Submit is a specific action on the form element. 

Overall impression: This exercise is really easy to read once you understand the solution.
However, coming up with the solution was difficult and I overcomplicated it. I think 
I have seen this pattern before but I don't naturally gravitate towards it. Maybe, it will become 
easier with some more practice. 

*/