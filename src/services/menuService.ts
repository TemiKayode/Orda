// In a real application, this would fetch data from Firestore.
import { db } from "@/lib/firebase";
import { collection, getDocs, query, where } from 'firebase/firestore';

export async function getMenuItems() {
  try {
    const menuItemsRef = collection(db, "menuItems");
    const snapshot = await getDocs(menuItemsRef);
    if (snapshot.empty) {
      console.log('No matching documents.');
      return [];
    }
    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() } as any));
  } catch (error) {
    console.error("Error fetching menu items:", error);
    return [];
  }
}

export async function getMenuItemsByVendor(vendorId: string) {
  try {
    const q = query(collection(db, "menuItems"), where("vendorId", "==", vendorId));
    const snapshot = await getDocs(q);
     if (snapshot.empty) {
      console.log('No matching documents.');
      return [];
    }
    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() } as any));
  } catch (error) {
    console.error(`Error fetching menu items for vendor ${vendorId}:`, error);
    return [];
  }
}
