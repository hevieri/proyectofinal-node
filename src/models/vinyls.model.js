import { db } from "../config/firebase.js";
import {
  collection,
  getDocs,
  getDoc,
  doc,
  addDoc,
  deleteDoc,
  updateDoc,
} from "firebase/firestore";

const vinylsRef = collection(db, "vinyls");

export const findAll = async () => {
  const snapshot = await getDocs(vinylsRef);
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
};

export const findById = async (id) => {
  const snapshot = await getDoc(doc(db, "vinyls", id));
  if (!snapshot.exists()) return null;
  return { id: snapshot.id, ...snapshot.data() };
};

export const create = async (vinyl) => {
  const docRef = await addDoc(vinylsRef, vinyl);
  return { id: docRef.id, ...vinyl };
};

export const update = async (id, data) => {
  await updateDoc(doc(db, "vinyls", id), data);
  return { id, ...data };
};

export const remove = async (id) => {
  await deleteDoc(doc(db, "vinyls", id));
};
