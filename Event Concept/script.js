// onclick
// onmouseover
// onmouseout
// onsubmit
// onchange




// console.log("Hello world");

// function greetuser(){
//     console.log("Proper Work");
    
// }

// const btn = document.querySelector(".btn");

// btn.addEventListener("click" , greetuser);

// btn.addEventListener("click" , function(){
//     console.log("Cutom function with add event listner");
    
// })



// form handaling method

// const email = document.querySelector("#email");
// const pass = document.querySelector("#pass");
// const form = document.querySelector("#form");
 
// form.addEventListener("submit" , function(event){
//     event.preventDefault();
//     console.log(email.value);
//     console.log(pass.value);    
// })


// let head = document.querySelector("#head");
// head.addEventListener("mouseover", function(){
//     console.log("On Mouse Over");
// })
// head.addEventListener("mouseout" , function(){
//     console.log("On mouse Out");
// })


// Bulb method with addEventListener

let img  = document.querySelector("#img");

img.addEventListener("mouseover" , function(){
    img.src = "https://png.pngtree.com/png-vector/20241017/ourmid/pngtree-glowing-light-bulb-clipart-perfect-for-innovation-and-energy-designs-png-image_14107782.png";
})
img.addEventListener("mouseout", function(){
    img.src= "https://t3.ftcdn.net/jpg/05/31/90/50/240_F_531905040_uZUjVnRB9LH2Xk30JTyPzILzRN02jnl3.jpg";
})



// const ul = document.querySelector(".images");
// const li = document.querySelector("#image-2");
// const a = document.querySelector("#link-1");

// ul.addEventListener("click" , function (event){
//     if(event.target.parentNode.tagName === "LI"){
//         event.target.parentNode.remove()
//         return
//     }
//     console.log("nahi remove hoskta");
    
//     console.log("ul clicked");
    
// })

// a.addEventListener('click' , function (event){
//     event.preventDefault()
//     console.log("anchor tag clicked");
    
// })