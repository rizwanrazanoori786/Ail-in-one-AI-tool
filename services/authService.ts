
import { auth, googleProvider } from './firebase';

export const loginWithEmail = (email: string, password: string) => {
  return auth.signInWithEmailAndPassword(email, password);
};

export const signupWithEmail = async (email: string, password: string, displayName: string) => {
  const userCredential = await auth.createUserWithEmailAndPassword(email, password);
  if (userCredential.user) {
    await userCredential.user.updateProfile({ displayName });
  }
  return userCredential;
};

export const loginWithGoogle = () => {
  // Force account selection every time
  googleProvider.setCustomParameters({ prompt: 'select_account' });
  return auth.signInWithPopup(googleProvider);
};

export const resetPassword = (email: string) => {
  return auth.sendPasswordResetEmail(email);
};

export const logoutUser = () => {
  return auth.signOut();
};
