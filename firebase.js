import {initializeApp} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import {getFirestore} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyAV-RDKHqis3RboOWKLBAYVIW-zXSfPCbc",
    authDomain: "site-dmd-4sem.firebaseapp.com",
    projectId: "site-dmd-4sem",
    storageBucket: "site-dmd-4sem.firebasestorage.app",
    messagingSenderId: "529899242028",
    appId: "1:529899242028:web:9a1c231ae24418b56e8789"
  };

  const app = initializeApp(firebaseConfig);
  export const db = getFirestore(app);