// Import Firebase modules
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword } 
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

// Your Firebase configuration (replace with yours)
const firebaseConfig = {
  apiKey: "AIzaSyAMIeGxMwzzvkGAPixKErciekDrgOyqpMA",
  authDomain: "simpleauth-44718.firebaseapp.com",
  projectId: "simpleauth-44718"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Register function
window.register = function () {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if(email === "" || password === ""){
    alert("Please enter email and password");
    return;
  }

  createUserWithEmailAndPassword(auth, email, password)
    .then(() => {
      alert("Registration Successful!");
      window.location.href = "index.html"; // Redirect to login page
    })
    .catch(error => {
      alert(error.message);
    });
};
