import express from "express";
import dotenv from "dotenv"; //.env lu config cheythath  use cheyan vennditt server il use
import { connectDB } from "./config/db.js";
import authRoutes from "./routes/auth.js";
import notesRoutes from "./routes/notes.js";
dotenv.config();

const PORT = process.env.PORT || 5000; //WE IMPORT DOTENV TO GET THE PORT FROM THE .ENV FILE
const app = express();

app.use(express.json()); //middleware to parse the request body as json

app.use("/api/users", authRoutes);
app.use("/api/notes", notesRoutes);

connectDB();
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
