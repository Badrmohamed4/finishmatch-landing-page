// Shared types for the FinishMatch application form and Firestore document shape.

export const SERVICE_OPTIONS = [
  "Full Finishing",
  "Interior Design",
  "Electrical",
  "Plumbing",
  "Painting",
  "Gypsum",
  "Flooring",
  "Kitchens",
  "Furniture",
] as const;

export type ServiceOption = (typeof SERVICE_OPTIONS)[number];

export interface ApplicationFormValues {
  companyName: string;
  ownerName: string;
  phone: string;
  email: string;
  city: string;
  yearsOfExperience: string;
  companyDescription: string;
  services: ServiceOption[];
  portfolioLink: string;
  instagram: string;
  facebook: string;
  website: string;
  additionalNotes: string;
  confirmAccuracy: boolean;
}

export interface UploadedFileMeta {
  name: string;
  url: string;
  size: number;
  type: string;
}

// Shape persisted to Firestore in the `applications` collection.
export interface ApplicationRecord {
  companyInformation: {
    companyName: string;
    city: string;
    yearsOfExperience: string;
    companyDescription: string;
  };
  ownerInformation: {
    ownerName: string;
    phone: string;
    email: string;
  };
  services: ServiceOption[];
  links: {
    portfolioLink: string;
    instagram: string;
    facebook: string;
    website: string;
  };
  additionalNotes: string;
  uploadedFiles: UploadedFileMeta[];
  submissionDate: string; // ISO string, mirrors Firestore serverTimestamp for quick reads
  createdAt: unknown; // Firestore serverTimestamp()
}

export type FormErrors = Partial<Record<keyof ApplicationFormValues, string>>;
