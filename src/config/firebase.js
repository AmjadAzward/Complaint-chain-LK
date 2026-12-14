import 'dotenv/config';
import { initializeApp, cert, applicationDefault } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

const account = process.env.FIREBASE_SERVICE_ACCOUNT;
const credential = account ? cert(JSON.parse(account))
  : process.env.GOOGLE_APPLICATION_CREDENTIALS ? applicationDefault() : null;
export const db = credential ? getFirestore(initializeApp({ credential })) : null;
