// Import Firebase modules
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth, onAuthStateChanged, signOut } 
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

// Check if user is logged in
onAuthStateChanged(auth, (user) => {
  if (!user) {
    // If not logged in, redirect to login page
    window.location.href = "index.html";
  }
});

// Logout function
window.logout = function () {
  signOut(auth).then(() => {
    alert("Logged Out Successfully!");
    window.location.href = "index.html";
  });
};
