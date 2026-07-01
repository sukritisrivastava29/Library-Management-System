import { Genre } from "./Genre";
export interface Book {
  id: number;
  name: string;
  pages: number;
  genre: string;
  isAvailable: boolean;
}