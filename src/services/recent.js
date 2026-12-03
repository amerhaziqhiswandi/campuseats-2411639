import { doc, getDoc, onSnapshot, setDoc } from 'firebase/firestore'
import { db } from '../firebase.js'

export function subscribeToRecent(uid, onData, onError) {
  return onSnapshot(
    doc(db, 'recent', uid),
    (snap) => {
      onData(snap.exists() ? snap.data().items ?? [] : [])
    },
    onError,
  )
}

export async function recordRecentlyViewed(uid, item) {
  if (!uid || !item) return
  const ref = doc(db, 'recent', uid)
  const snap = await getDoc(ref)
  const current = snap.exists() ? snap.data().items ?? [] : []

  // Remove duplicate if already in list, prepend newest, keep max 5
  const filtered = current.filter((x) => x.id !== item.id)
  const updated = [
    {
      id: item.id,
      name: item.name,
      price: item.price,
      vendorId: item.vendorId,
      vendorName: item.vendorName ?? '',
    },
    ...filtered,
  ].slice(0, 5)

  await setDoc(ref, { items: updated }, { merge: true })
}