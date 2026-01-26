// 1. Click to Change Background
// When a button is clicked, change the background color of the entire page to a random color.


// const btn = document.querySelector("#btn");

// btn.addEventListener('click' , function(){

//  const randomColor =  "#" + Math.floor(Math.random() * 16777215).toString(16);
//  document.body.style.backgroundColor = randomColor;
// });



 // 2. Toggle Light Mode / Dark Mode
// Add a button that toggles between light and dark themes using class changes.

// const ToggleBtn = document.querySelector("#Tbtn");

// ToggleBtn.addEventListener('click' , function(){
//  document.body.classList.toggle("dark")
// })


// 3. Hide Element on Click
// When a specific element is clicked, hide it from view using style.display = 'none'.


// hideElement.addEventListener('click' , function(e){
// e.target.classList.add("hide");
// });


// 4. Counter with Buttons
// Create "Increase" and "Decrease" buttons that modify a number displayed on the screen.

// const countDisplay = document.querySelector('#count');
// const dec = document.querySelector('#decr');
// const inc = document.querySelector('#inc');

// let counter = 0;

// inc.addEventListener('click' , function(){
//  counter++;
//  countDisplay.textContent = counter;
// });

// dec.addEventListener('click', function(){
//  counter--;
//  countDisplay.textContent = counter;
// });


// 5. Disable Button After Click
// Create a button that disables itself after being clicked once.


// const disableBtn = document.querySelector('#disable');

// disableBtn.addEventListener('click' , function(){
//  disableBtn.disabled = true;
// });

// 6. Live Character Count
// Display how many characters have been typed into a textarea in real time.


// const textarea = document.querySelector("#text");
// const count = document.querySelector('#count');

// textarea.addEventListener('input',function(){
//     count.textContent = textarea.value.length;
// });

// 7. Password Strength Checker
// Show strength feedback ("Weak", "Strong") as the user types a password.


// const password = document.querySelector("#pass");
// const strength = document.querySelector("#strength");

// password.addEventListener('input', function(){
//     const value = password.value;

//     if(value.length < 4){
//         strength.textContent = "Strength: Weak";
//     }else if(value.length <8){
//         strength.textContent = "Strength: Medium";
//     }else{
//         strength.textContent = "Strength: Strong";
//     }
// });



// 8. Enter to Submit
// When the user presses Enter inside an input field, submit the form (or show an alert).

// const input = document.getElementById('input');

// input.addEventListener('keydown' , function (e){
//     if(e.key === "Enter"){
//         alert('Form Submitted !');
//     }
// });


// 9. Auto Uppercase Input
// As the user types in a text field, convert the characters to uppercase live.


// const input = document.getElementById('userInput');

// input.addEventListener('input' , function(){
//     input.value = input.value.toUpperCase();
// })



// 10. Detect Forbidden Words
// Prevent form submission if input contains banned words (like "spam", "test").

// const input = document.getElementById("textInput");
// const btn = document.getElementById("submit");
// const msg = document.getElementById("msg");


// const bannedWords = ["spam" , "test"];

// btn.addEventListener("click" , function(){
//     const text = input.value.toLowerCase();

//     for(let word of bannedWords){
//         if(text.includes(word)){
//             msg.textContent = "Forbidden word detected";
//             return; 
//         }
//     }
//     msg.textContent =  "submitted sccessfully! ";

// });






// 11. Dropdown Dynamic Update
// When a country is selected in one dropdown, dynamically populate a second dropdown with its cities.


// const country = document.getElementById("country");
// const city = document.getElementById("city");

// const data = {
//     pakistan :["Karachi" , "Islamabad" ,  "Peshawar" , "Lahore" , "Quetta"],
//     india:["Dehli" , "Mumbai" , "Chennai" , "Mumbai" , "Kalkata"]
// };

// country.addEventListener("change" , function(){
//     city.innerHTML = "<option>Select city</option>";


//     const selectedCountry = country.value;

//     if(data[selectedCountry]){
//         for(let c of data[selectedCountry]){
//             city.innerHTML +=  `<option>${c}</option>`;
//         }
//     }
// });

// 12. Form Validation on Submit
// Validate all fields (e.g., name, email) when the form is submitted. Show inline error messages.

// const form = document.getElementById("form");
// const name =  document.getElementById("name");
// const email = document.getElementById("email");


// const nameError = document.getElemetnById("nameError");
// const emailError = document.getElementById("emailError");

// form.addEventListener("submit" , function(e){
//     e.preventDefault();

//     nameError.textContent = "";
//     email.Error.textContent = "";

//     if(name.value === ""){
//         nameError.textContent = "Name is required";
//     }
//     if(email.value === ""){
//         emailError.textContent = "Email is Required";
//     }
// });


// 13. Show/Hide Password
// Toggle password visibility with a checkbox or icon (eye icon behavior).


// const pass = document.getElementById("pass");
// const check = document.getElementById("showPass");

// check.addEventListener("change" , function(){
//     if(check.checked){
//         pass.type = "text";
//     }else{
//         pass.type = "password";
//     }
// });


// 14. Color Picker Live Preview
// Use an <input type="color"> to change the background color of a preview box live.


// const picker = document.getElementById("colorPicker");
// const box = document.getElementById("box");

// picker.addEventListener("change" , function(){
//     box.style.backgroundColor = picker.value;
// });


// 15. Checkbox Agreement
// Disable the "Submit" button unless a "Terms and Conditions" checkbox is checked.

// const checkbox = document.getElementById("agree");
// const btn = document.getElementById("submit");

// checkbox.addEventListener("change" , function(){
//     btn.disabled = !checkbox.checked;
// });


// const thumb = document.getElementById("thumb");
// const preview = document.getElementById("preview");

// thumb.addEventListener("mouseover" , function(){
//     preview.style.display = "block";
// });

// thumb.addEventListener("mouseout" , function(){
//     preview.style.display = "none";
// })


// 17. Scroll to Reveal Button
// Display a "Back to Top" button only when the user scrolls down 300px or more.

// const topBtn = document.getElementById("topBtn");

// window.addEventListener("scroll" , function (){
//     if(window.scrollY >= 300){
//         topBtn.style.display = "block";
//     }else{
//         topBtn.style.display = "none";
//     }
// });

// topBtn.addEventListener("click" , function(){
//     window.scrollTo({top:0, behavior: "smooth"});
// });


// 18. Form Auto Save
// Save form inputs to localStorage as the user types and restore them on reload.

// const nameInput = document.getElementById("name");
// const emailInput = document.getElementById("email");
// const ageInput = document.getElementById("age");

// // restore saved value in page load
// nameInput.value = localStorage.getItem("name") || "";
// emailInput.value = localStorage.getItem("email")|| "";
// ageInput.value = localStorage.getItem("age" || "");

// // save on typing

// nameInput.addEventListener("input" , function(){
//     localStorage.getItem("name" , nameInput.value);
// });

// emailInput.addEventListener("input" , function(){
//     localStorage.getItem("email" , emailInput.value);
// });

// ageInput.addEventListener("input" , function(){
//     localStorage.getItem("age" , ageInput.value);
// });

// 19. Click Outside to Close Modal
// Create a modal that closes when clicking anywhere outside of it.



// const openBtn = document.getElementById("openModal");
// const overlay = document.getElementById("overlay");

// openBtn.addEventListener("click" , function(){
//     overlay.style.display = "block";
// });

// // click outside model

// overlay.addEventListener("click" , function(e){
//     if(e.target === overlay){
//         overlay.style.display === "none";
//     }
// });


// 20. Key Logger Tracker
// Track and display keys pressed on the keyboard in a <div> (excluding special keys).

const box = document.getElementById("keys");

document.addEventListener("keydown" , function(e){
    // ignore special keys
    if(e.key.length >1) return;
    box.textContent += e.key;
});