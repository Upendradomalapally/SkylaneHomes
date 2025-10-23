// Schema file for shared types and data models
// Currently using in-memory storage - no database schemas needed
// Add Drizzle schemas here if you implement database persistence in the future

export type ContactSubmission = {
  name: string;
  email: string;
  phone: string;
  message: string;
  submittedAt: Date;
};
