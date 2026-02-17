// Import Firebase modules
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth, signInWithEmailAndPassword } 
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

// Login function
window.login = function () {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if(email === "" || password === ""){
    alert("Please enter email and password");
    return;
  }

  signInWithEmailAndPassword(auth, email, password)
    .then(() => {
      alert("Login Successful!");
      window.location.href = "dashboard.html"; // Redirect to dashboard
    })
    .catch(error => {
      alert("Invalid Credentials");
    });
};
