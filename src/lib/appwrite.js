import { Client, Databases } from 'appwrite';

/**
 * Appwrite Client Initialization
 * Sets up the singleton client and databases instance for the project.
 */
const client = new Client()
  .setEndpoint(import.meta.env.VITE_APPWRITE_ENDPOINT)
  .setProject(import.meta.env.VITE_APPWRITE_PROJECT_ID);

export const databases = new Databases(client);
export default client;
