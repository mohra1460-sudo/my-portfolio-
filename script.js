function changeText() {
    document.getElementById("title").innerHTML = "Welcome Mirna";
}
function changeColor() {
  document.getElementById("title").style
  .color = "blue";
}
function hideText() {
  document.getElementById("mam").style
  .display = "none";
}
function showText() {
    document.getElementById("mam").style
    .display = "block";
}
function showName() {
    let name = document.getElementById("name").value;
    document.getElementById("mam").innerHTML = "Hello " + name;
}
function showMessage() {
    alert("I am Merna, a student learning programming");
}
function showName() {
  alert("Merna Adel");
}
function submitForm(event) {
    event.preventDefault();
    alert("Your form has been submitted successfully!");
}
function checkAge() {
let age = 
document.getElementById("age").value;
if (age < 13) {
    alert("You are a child");
} else if (age < 18) {
    alert("You are a teenager");
} else {
  alert("You are an adult");
}
}
for (let i = 1; 1 <= 5; i++) {
  console.log(i);
}
