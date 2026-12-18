let form= document.querySelector("form");




form.addEventListener("submit",function (e){

e.preventDefault();

addUser(e);

});
function addUser(evt){
let name = document.querySelector("#name".value);
let email = document.querySelector("#email").value;
let age = document.querySelector("#age").value;
let city = document.querySelector("#city").value;
let div = document.createElement("div");
div.setAttribute("class","user-list");
let h3= document.createElement("h3");
let pName= document.querySelector("p");

console.log(div)
}