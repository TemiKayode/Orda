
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

async function seedDatabase() {
  console.log('Starting to seed database...');

  try {
    // Seed Vendors
    const vendors = getVendors();
    const vendorsBatch = writeBatch(db);
    const vendorsCollection = collection(db, 'vendors');

    console.log(`Seeding ${vendors.length} vendors...`);
    vendors.forEach((vendor) => {
      const { id, ...vendorData } = vendor;
      const vendorRef = doc(vendorsCollection, id);
      vendorsBatch.set(vendorRef, vendorData);
    });

    await vendorsBatch.commit();
    console.log('Vendors seeded successfully.');

    // Seed Menu Items
    const menuItems = getMenuItems();
    const menuItemsBatch = writeBatch(db);
    const menuItemsCollection = collection(db, 'menuItems');

    console.log(`Seeding ${menuItems.length} menu items...`);
    menuItems.forEach((item) => {
      const { id, ...itemData } = item; // Use original ID from mock
      const itemRef = doc(menuItemsCollection); // Let firestore generate a new ID
      menuItemsBatch.set(itemRef, {...itemData, originalId: id});
    });

    await menuItemsBatch.commit();
    console.log('Menu items seeded successfully.');

    console.log('Database seeding completed.');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
