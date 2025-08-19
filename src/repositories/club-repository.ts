import { club } from "../models/club-model";
import fs from "fs/promises";



export const findAllClubs = async (): Promise<club[]> => {
  const database = await fs.readFile("./src/database/clubs.json", "utf8");
  const clubs: club[] = JSON.parse(database);
  return clubs;
};