
import {
  collection,
  doc,
  addDoc,
  updateDoc,
  deleteDoc,
  setDoc,
  getDocs,
  getDoc,
  onSnapshot,
  query,
  orderBy,
  runTransaction,
  serverTimestamp,
} from 'firebase/firestore';

import { db } from '../config/firebase';

// مرجع أنشطة المستخدم
function activitiesRef(uid) {
  return collection(db, 'users', uid, 'activities');
}

// مرجع ملف المستخدم
function profileRef(uid) {
  return doc(db, 'users', uid);
}

// مرجع شارات المستخدم
function badgesRef(uid) {
  return collection(db, 'users', uid, 'achievements');
}

// تحويل مستندات Firestore إلى Array
function documents(snapshot) {
  return snapshot.docs.map(d => ({
    ...d.data(),
    id: d.id,
  }));
}

// إضافة نشاط
export function aktiviteEkle(uid, activity) {
  return addDoc(activitiesRef(uid), {
    ...activity,
    createdAt: serverTimestamp(),
  });
}

// حذف نشاط
export function aktiviteSil(uid, id) {
  return deleteDoc(
    doc(db, 'users', uid, 'activities', id)
  );
}

// تعديل نشاط
export function aktiviteGuncelle(uid, id, data) {
  return updateDoc(
    doc(db, 'users', uid, 'activities', id),
    data
  );
}

// جلب الأنشطة
export async function aktiviteleriGetir(uid) {
  const snapshot = await getDocs(activitiesRef(uid));
  return documents(snapshot);
}

// الاستماع للتغييرات في الأنشطة
export function aktiviteleriDinle(uid, callback, onError) {
  const q = query(
    activitiesRef(uid),
    orderBy('createdAt', 'desc')
  );

  return onSnapshot(
    q,
    snapshot => callback(documents(snapshot)),
    onError
  );
}

// الاستماع لتغييرات الملف الشخصي
export function profiliDinle(uid, callback, onError) {
  return onSnapshot(
    profileRef(uid),
    snapshot => callback(
      snapshot.exists() ? snapshot.data() : null
    ),
    onError
  );
}

// جلب الملف الشخصي
export async function profiliGetir(uid) {
  const snapshot = await getDoc(profileRef(uid));

  return snapshot.exists()
    ? snapshot.data()
    : null;
}

// حفظ الملف الشخصي
export function profilKaydet(uid, data) {
  return setDoc(
    profileRef(uid),
    data,
    { merge: true }
  );
}

// الاستماع للشارات
export function rozetleriDinle(uid, callback, onError) {
  return onSnapshot(
    badgesRef(uid),
    snapshot => callback(documents(snapshot)),
    onError
  );
}

// حفظ الشارة عند اكتسابها لأول مرة فقط
export async function rozetKaydet(uid, badge) {
  const ref = doc(
    db,
    'users',
    uid,
    'achievements',
    badge.id
  );

  return runTransaction(db, async transaction => {
    const existing = await transaction.get(ref);

    if (existing.exists()) {
      return false;
    }

    transaction.set(ref, {
      name: badge.name,
      earnedAt: serverTimestamp(),
    });

    return true;
  });
}
