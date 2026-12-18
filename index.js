let form= document.querySelector("form");


let userList = document.querySelector(".user-list");

form.addEventListener("submit",function (e){

e.preventDefault();

addUser(e);

});
function addUser(evt){
let name = document.querySelector("#name").value;
let email = document.querySelector("#email").value;
let age = document.querySelector("#age").value;
let city = document.querySelector("#city").value;
let div = document.createElement("div");
div.setAttribute("class","user-card");
let h3= document.createElement("h3");
let pAge = document.createElement("p");
let pEmail = document.createElement("p");
let pCity = document.createElement("p");
h3.textContent=name;
pAge.textContent=`Age:${age}`;
pCity.textContent=`city:${city}`;
pEmail.textContent=` email:${email}`;
div.append(h3);
div.append(pAge);
div.appendChild(pEmail);
div.append(pCity);
userList.appendChild(div);

console.log(name);


}