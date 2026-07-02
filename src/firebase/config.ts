import { initializeApp, getApps } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import { getStorage } from 'firebase/storage'

const firebaseConfig = {
  apiKey: "AIzaSyB4mh2yU0X_pGLiYg1jptBmtvgqiXL8DAE",
  authDomain: "odontosell-d192f.firebaseapp.com",
  projectId: "odontosell-d192f",
  storageBucket: "odontosell-d192f.firebasestorage.app",
  messagingSenderId: "19401807019",
  appId: "1:19401807019:web:2b8e736194c57a066513ee",
}

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0]

export const auth = getAuth(app)
export const db = getFirestore(app)
export const storage = getStorage(app)