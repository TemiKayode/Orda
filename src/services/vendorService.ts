// In a real application, this would fetch data from Firestore
// and perform location-based queries.
import { db } from "@/lib/firebase";
import { collection, getDocs } from "firebase/firestore";

export async function getVendors() {
  try {
    const vendorsCollection = collection(db, 'vendors');
    const vendorSnapshot = await getDocs(vendorsCollection);
    if (vendorSnapshot.empty) {
      console.log('No matching documents.');
      return [];
    }
    const vendorList = vendorSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    return vendorList as any[];
  } catch (error) {
    console.error("Error fetching vendors:", error);
    return [];
  }
}
