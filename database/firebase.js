import { initializeApp } from "firebase/app";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import {
  getFirestore,
  collection,
  getDocs,
  getDoc,
  addDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  doc,
} from "firebase/firestore";

const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASE_API_KEY,
  authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID,
  storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.REACT_APP_FIREBASE_APP_ID,
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

export const signUpUser = async (email, password) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password,
    );
    return { data: userCredential.user, error: null };
  } catch (error) {
    return { data: null, error };
  }
};

export const signInUser = async (email, password) => {
  try {
    const userCredential = await signInWithEmailAndPassword(
      auth,
      email,
      password,
    );
    return { data: userCredential.user, error: null };
  } catch (error) {
    return { data: null, error };
  }
};

export const signOutUser = async () => {
  try {
    await signOut(auth);
    return { error: null };
  } catch (error) {
    return { error };
  }
};

export const getCurrentUser = () => {
  const user = auth.currentUser;
  return { data: user, error: user ? null : new Error("No user logged in") };
};

export const getDocuments = async (collectionName) => {
  try {
    const snapshot = await getDocs(collection(db, collectionName));
    const data = snapshot.docs.map((docSnap) => ({
      id: docSnap.id,
      ...docSnap.data(),
    }));
    return { data, error: null };
  } catch (error) {
    return { data: null, error };
  }
};

export const getDocumentById = async (collectionName, docId) => {
  try {
    const docRef = doc(db, collectionName, docId);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { data: { id: docSnap.id, ...docSnap.data() }, error: null };
    }
    return { data: null, error: new Error("Document does not exist") };
  } catch (error) {
    return { data: null, error };
  }
};

export const insertDocument = async (collectionName, documentData) => {
  try {
    const docRef = await addDoc(collection(db, collectionName), documentData);
    return { data: { id: docRef.id, ...documentData }, error: null };
  } catch (error) {
    return { data: null, error };
  }
};

export const setDocument = async (collectionName, docId, documentData) => {
  try {
    await setDoc(doc(db, collectionName, docId), documentData);
    return { data: { id: docId, ...documentData }, error: null };
  } catch (error) {
    return { data: null, error };
  }
};

export const updateDocument = async (collectionName, docId, updates) => {
  try {
    await updateDoc(doc(db, collectionName, docId), updates);
    return { data: { id: docId, ...updates }, error: null };
  } catch (error) {
    return { data: null, error };
  }
};

export const deleteDocument = async (collectionName, docId) => {
  try {
    await deleteDoc(doc(db, collectionName, docId));
    return { data: { id: docId }, error: null };
  } catch (error) {
    return { data: null, error };
  }
};
