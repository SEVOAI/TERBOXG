
export type CategoryType = 
  | 'Action' 
  | 'Thriller' 
  | 'Horror' 
  | 'Comedy' 
  | 'Romance' 
  | 'Sci-Fi' 
  | 'Fantasy' 
  | 'Crime' 
  | 'Drama';

export interface Movie {
  id: string;
  title: string;
  description: string;
  posterUrl: string;
  videoUrl: string;
  rating: number;
  category: CategoryType;
  year: number;
  servers: string[];
}

export interface FirebaseConfig {
  apiKey: string;
  projectId: string;
  appId: string;
  databaseURL: string;
  storageBucket: string;
}
