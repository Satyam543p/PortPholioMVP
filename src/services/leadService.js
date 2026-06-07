import { ID } from 'appwrite';
import { databases } from '../lib/appwrite';

/**
 * Lead Submission Service
 * Handles sending contact form data to the Appwrite Database.
 *
 * @param {Object} leadData - The lead information.
 * @param {string} leadData.name - Name of the lead.
 * @param {string} leadData.email - Email of the lead.
 * @param {string} leadData.budget - Project budget range.
 * @param {string} leadData.vision - Project vision/description.
 * @returns {Promise<Object>} The created document if successful.
 * @throws {Error} If the submission fails.
 */
export const submitLead = async ({ name, email, budget, vision }) => {
  const databaseId = import.meta.env.VITE_APPWRITE_DATABASE_ID;
  const collectionId = import.meta.env.VITE_APPWRITE_COLLECTION_ID;

  if (!databaseId || !collectionId) {
    throw new Error('Appwrite Database or Collection ID is missing in environment variables.');
  }

  try {
    const response = await databases.createDocument(
      databaseId,
      collectionId,
      ID.unique(),
      {
        name,
        email,
        budget,
        vision,
        submittedAt: new Date().toISOString(),
      }
    );
    return response;
  } catch (error) {
    console.error('Appwrite Lead Submission Error:', error);
    throw error;
  }
};
