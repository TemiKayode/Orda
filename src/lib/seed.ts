
// This script is used to seed the Firestore database with initial data.
// To run this script, use the command: `npm run seed`
// Before running, ensure you have authenticated with Google Cloud CLI by running:
// `gcloud auth application-default login`

import { initializeApp } from 'firebase/app';
import { getFirestore, collection, writeBatch, doc } from 'firebase/firestore';
import { getVendors } from '@/services/vendorService';
import { getMenuItems } from '@/services/menuService';
import dotenv from 'dotenv';

dotenv.config();

// Your web app's Firebase configuration
const firebaseConfig = {
    projectId: 'orda-7sw2f',
    appId: '1:178635613164:web:df3716f515006f703716c9',
    storageBucket: 'orda-7sw2f.firebasestorage.app',
    apiKey: 'AIzaSyBwG3NJAOGF6-gRrOpwKAcR5uWJOAsZfvc',
    authDomain: 'orda-7sw2f.firebaseapp.com',
    measurementId: '',
    messagingSenderId: '178635613164',
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Mock user data for seeding
const mockUsers = [
    {
        uid: 'SAMPLESIGNEDINUSER', // Use a placeholder UID
        name: 'Bade Thompson',
        email: 'bade@example.com',
        photoURL: 'https://placehold.co/100x100.png'
    },
];


async function seedDatabase() {
  console.log('Starting to seed database...');
  const batch = writeBatch(db);

  try {
    // Seed Vendors
    const vendors = getVendors();
    const vendorsCollection = collection(db, 'vendors');
    console.log(`Seeding ${vendors.length} vendors...`);
    vendors.forEach((vendor) => {
      const { id, ...vendorData } = vendor;
      const vendorRef = doc(vendorsCollection, id);
      batch.set(vendorRef, vendorData);
    });

    // Seed Menu Items
    const menuItems = getMenuItems();
    const menuItemsCollection = collection(db, 'menuItems');
    console.log(`Seeding ${menuItems.length} menu items...`);
    menuItems.forEach((item) => {
      const { id, ...itemData } = item; // Use original ID from mock
      const itemRef = doc(menuItemsCollection); // Let firestore generate a new ID
      batch.set(itemRef, {...itemData, originalId: id});
    });

    // Seed Users
    const usersCollection = collection(db, 'users');
    console.log(`Seeding ${mockUsers.length} users...`);
    mockUsers.forEach((user) => {
        const userRef = doc(usersCollection, user.uid);
        batch.set(userRef, user);
    });

    await batch.commit();
    console.log('Database seeding completed successfully.');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
