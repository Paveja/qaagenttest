import { getDatabase } from "../src/lib/database";
const database = getDatabase();
database.$client.close();
console.info("Orbit inquiry database is ready.");
