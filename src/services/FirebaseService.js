// src/services/FirebaseService.js

// Mocking Firebase service for SkyMaster
// In production, this would import { auth, db } from './firebaseConfig'

export const login = async (email, password) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Mock logic: admin@skymaster.com -> ADMIN, else USER
      if (email.toLowerCase().includes('admin')) {
        resolve({
          uid: 'admin-123',
          email: email,
          displayName: 'Organizer One',
          role: 'ADMIN',
        });
      } else {
        resolve({
          uid: 'user-456',
          email: email,
          displayName: 'Flyer Fan',
          role: 'USER',
        });
      }
    }, 1000); // Simulate network delay
  });
};

export const updateFlightStatus = async (birdId, status, time) => {
  return new Promise((resolve) => {
    console.log(`[Firebase] Flight Status Updated: Bird ${birdId} is now ${status} at ${time}`);
    setTimeout(() => {
      resolve(true);
    }, 500);
  });
};

export const logSighting = async (birdId, location) => {
  return new Promise((resolve) => {
    console.log(`[Firebase] Bird Sighted: ${birdId} at [${location.latitude}, ${location.longitude}]`);
    setTimeout(() => {
      resolve(true);
    }, 500);
  });
};

export const getActiveTournaments = async () => {
    // Mock data for Dashboard
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve([
                { id: '1', name: 'Sky High Endurance 2024', status: 'Live', participants: 12 },
                { id: '2', name: 'Tumbler World Cup', status: 'Upcoming', participants: 8 },
            ]);
        }, 800);
    });
};
