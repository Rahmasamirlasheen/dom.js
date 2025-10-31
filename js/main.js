
function register() {
  var name = document.getElementById("name").value;       
  var email = document.getElementById("email").value;     
  var pass = document.getElementById("password").value;    
  var msg = document.getElementById("msg");                

  
  if (name == "" || email == "" || pass == "") {
    msg.textContent = "please enter all data"; 
    return; 
  }
  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; 
  if (!emailPattern.test(email)) { 
    msg.textContent = "invalid email"; 
    return; 
  }
  var users = JSON.parse(localStorage.getItem("users")) || [];
  var exist = users.find(u => u.email === email);
  if (exist) { 
    msg.textContent = "the email is used by"; 
    return; 
  }
  users.push({ name: name, email: email, password: pass });
  // localStorage
  localStorage.setItem("users", JSON.stringify(users));
  msg.style.color = "green";
  msg.textContent =!"data has been recorded successfuiiy";
  setTimeout(() => window.location.href = "login.html", 1500);
}
