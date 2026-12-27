import {
  collection,
  doc,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  orderBy,
  query,
  Timestamp,
} from 'firebase/firestore'
import { db } from '../firebase'
import { Venue } from '../types/index'

function docToVenue(id: string, data: Record<string, any>): Venue {
  return {
    id,
    name: data.name,
    naverMapUrl: data.naverMapUrl ?? '',
    createdAt: data.createdAt?.toDate() ?? new Date(),
  }
}

export async function getVenues(): Promise<Venue[]> {
  const q = query(collection(db, 'venues'), orderBy('name'))
  const snap = await getDocs(q)
  return snap.docs.map((d) => docToVenue(d.id, d.data()))
}

export async function addVenue(name: string, naverMapUrl: string): Promise<string> {
  const ref = await addDoc(collection(db, 'venues'), {
    name,
    naverMapUrl,
    createdAt: Timestamp.now(),
  })
  return ref.id
}

export async function updateVenue(id: string, name: string, naverMapUrl: string): Promise<void> {
  await updateDoc(doc(db, 'venues', id), { name, naverMapUrl })
}

export async function deleteVenue(id: string): Promise<void> {
  await deleteDoc(doc(db, 'venues', id))
}
