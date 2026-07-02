import {
  collection,
  addDoc,
  getDocs,
  getDoc,
  doc,
  deleteDoc,
  query,
  where,
  orderBy,
  QueryConstraint,
} from 'firebase/firestore'
import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage'
import { db, storage } from '../config'
import { Product, Category, Condition } from '@/types'

async function uploadImage(file: File, productId: string, index: number): Promise<string> {
  const ext = file.name.split('.').pop()
  const storageRef = ref(storage, `products/${productId}/${index}.${ext}`)
  await uploadBytes(storageRef, file)
  return getDownloadURL(storageRef)
}

export async function createProduct(
  data: Omit<Product, 'id' | 'images' | 'createdAt'>,
  imageFiles: File[]
): Promise<string> {
  const docRef = await addDoc(collection(db, 'products'), {
    ...data,
    images: [],
    createdAt: new Date().toISOString(),
  })

  const imageUrls = await Promise.all(
    imageFiles.map((file, i) => uploadImage(file, docRef.id, i))
  )

  await addDoc(collection(db, 'products'), {
    ...data,
    id: docRef.id,
    images: imageUrls,
    createdAt: new Date().toISOString(),
  })

  await deleteDoc(docRef)

  const finalRef = await addDoc(collection(db, 'products'), {
    ...data,
    images: imageUrls,
    createdAt: new Date().toISOString(),
  })

  return finalRef.id
}

export interface ProductFilters {
  category?: Category
  condition?: Condition
  orderByField?: 'price' | 'createdAt'
  orderDirection?: 'asc' | 'desc'
}

export async function getProducts(filters: ProductFilters = {}): Promise<Product[]> {
  const constraints: QueryConstraint[] = []

  if (filters.category) {
    constraints.push(where('category', '==', filters.category))
  }

  if (filters.condition) {
    constraints.push(where('condition', '==', filters.condition))
  }

  constraints.push(orderBy(filters.orderByField ?? 'createdAt', filters.orderDirection ?? 'desc'))

  const q = query(collection(db, 'products'), ...constraints)
  const snapshot = await getDocs(q)

  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() } as Product))
}

export async function getProductById(id: string): Promise<Product | null> {
  const snap = await getDoc(doc(db, 'products', id))
  if (!snap.exists()) return null
  return { id: snap.id, ...snap.data() } as Product
}

export async function deleteProduct(productId: string, images: string[]) {
  await deleteDoc(doc(db, 'products', productId))
  await Promise.allSettled(
    images.map((url) => {
      const storageRef = ref(storage, url)
      return deleteObject(storageRef)
    })
  )
}
