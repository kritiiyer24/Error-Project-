try {
  let result = undefinedVariable + 10;
} 

catch (error) {
  document.getElementById("a1").innerHTML = "Error caught: " + error.message;
}
