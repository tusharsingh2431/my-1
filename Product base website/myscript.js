let form = document.querySelector("form");

form.addEventListener("submit",function(event){
   event.preventDefault();
   user=document.querySelector("#user");
   pass=document.querySelector("#pass");
   console.log(user.value);
   console.log(pass.value);
});