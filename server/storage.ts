import { type ContactSubmission } from "@shared/schema";

// Storage interface for future backend implementation
// Currently, contact form uses mailto: links
// To implement backend storage, uncomment and expand this interface

export interface IStorage {
  // Example: saveContactSubmission(submission: ContactSubmission): Promise<void>;
  // Add your storage methods here when implementing backend email service
}

export class MemStorage implements IStorage {
  // Placeholder storage class
  // Implement methods here when adding backend functionality
  constructor() {}
}

export const storage = new MemStorage();
