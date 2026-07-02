import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth'
import { doc, setDoc } from 'firebase/firestore'
import { auth, db } from '../config'
import { UserProfile } from '@/types'

export async function registerWithEmail(
  email: string,
  password: string,
  profile: Omit<UserProfile, 'id' | 'createdAt' | 'email'>
) {
  const credential = await createUserWithEmailAndPassword(auth, email, password)
  const user = credential.user

  const userProfile: UserProfile = {
    id: user.uid,
    email,
    name: profile.name,
    university: profile.university,
    phone: profile.phone,
    createdAt: new Date().toISOString(),
  }

  await setDoc(doc(db, 'users', user.uid), userProfile)
  return userProfile
}

export async function loginWithEmail(email: string, password: string) {
  const credential = await signInWithEmailAndPassword(auth, email, password)
  return credential.user
}

export async function logout() {
  await signOut(auth)
}
