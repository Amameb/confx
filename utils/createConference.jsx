import { addDoc, collection } from "firebase/firestore";
import { db, auth } from "../../firebaseConfig";

const createConference = async (title, description, imageUrl, date) => {
  await addDoc(collection(db, "conferences"), {
    title,
    description,
    imageUrl,
    date,
    organizerId: auth.currentUser.uid,
    participants: [],
  });
};
