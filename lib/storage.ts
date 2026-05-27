import { db } from './firebase';
import {
  collection,
  addDoc,
  doc,
  updateDoc,
  getDocs,
  query,
  orderBy,
  limit,
  onSnapshot,
  getCountFromServer,
  type Unsubscribe,
} from 'firebase/firestore';

export interface ScoreEntry {
  id?: string;
  username: string;
  score: number;
  level: number;
  levelName: string;
  categories: Record<string, number>;
  timestamp: number;
}

export interface CodableEntry {
  id?: string;
  username: string;
  status: 'joined' | 'answering' | 'submitted';
  score?: number;
  level?: number;
  levelName?: string;
  categories?: Record<string, number>;
  joinedAt: number;
  submittedAt?: number;
}

type Store = 'scores-public' | 'codable';

export async function saveScore(data: Omit<ScoreEntry, 'id'>, store: Store = 'scores-public'): Promise<string> {
  const colRef = collection(db, store);
  const docRef = await addDoc(colRef, data);
  return docRef.id;
}

export async function saveCodableEntry(data: Omit<CodableEntry, 'id'>): Promise<string> {
  const colRef = collection(db, 'codable');
  const docRef = await addDoc(colRef, data);
  return docRef.id;
}

export async function updateCodableEntry(entryId: string, data: Partial<CodableEntry>): Promise<void> {
  const docRef = doc(db, 'codable', entryId);
  await updateDoc(docRef, data);
}

export async function getLeaderboard(store: Store = 'scores-public', max = 10): Promise<ScoreEntry[]> {
  const colRef = collection(db, store);
  const q = query(colRef, orderBy('score', 'desc'), limit(max));
  const snapshot = await getDocs(q);

  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() } as ScoreEntry));
}

export async function getScoreCount(store: Store = 'scores-public'): Promise<number> {
  const colRef = collection(db, store);
  const snapshot = await getCountFromServer(colRef);
  return snapshot.data().count;
}

export function subscribeToCodable(callback: (entries: CodableEntry[]) => void): Unsubscribe {
  const colRef = collection(db, 'codable');
  return onSnapshot(colRef, (snapshot) => {
    const entries: CodableEntry[] = snapshot.docs.map((d) => ({
      id: d.id,
      ...d.data(),
    } as CodableEntry));
    callback(entries);
  });
}

export function subscribeToScores(store: Store, callback: (entries: ScoreEntry[]) => void): Unsubscribe {
  const colRef = collection(db, store);
  const q = query(colRef, orderBy('score', 'desc'));
  return onSnapshot(q, (snapshot) => {
    const entries: ScoreEntry[] = snapshot.docs.map((d) => ({
      id: d.id,
      ...d.data(),
    } as ScoreEntry));
    callback(entries);
  });
}
