import express from "express";
import Note from "../models/Note.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

//get notes
router.get("/", protect, async (req, res) => {
  try {
    const notes = await Note.find({ createdBy: req.user._id }); //find notes by user id
    res.json(notes);
  } catch (error) {
    console.error("error getting notes:", error);
    res.status(500).json({ message: "server error" });
  }
});

//create a  notes
router.post("/", protect, async (req, res) => {
  const { title, description } = req.body;
  try {
    if (!title || !description) {
      return res.status(400).json({ message: "please fill all fields" });
    }
    const note = await Note.create({
      title,
      description,
      createdBy: req.user._id,
    });
    res.status(201).json(note);
  } catch (error) {
    console.error("error creating note:", error);
    res.status(500).json({ message: "server error" });
  }
});

//get a note
router.get("/:id", protect, async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) {
      return res.status(404).json({ message: "note not found" });
    }
  } catch (error) {
    console.error("error getting note:", error);
  }
});

//update a note
router.put("/:id", protect, async (req, res) => {
  const { title, description } = req.body;
  try {
    const note = await Note.findById(req.params.id);
    if (!note) {
      return res.status(404).json({ message: "note not found" });
    }
    if (note.createdBy.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: "not authorized" });
    }
    note.title = title || note.title;
    note.description = description || note.description;
    const updatedNote = await note.save();
    res.json(updatedNote);
  } catch (error) {
    res.status(500).json({ message: "server error" });
  }
});

//delete a note
router.delete("/:id", protect, async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) {
      return res.status(404).json({ message: "note not found" });
    }
    if (note.createdBy.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: "not authorized" });
    }
    await note.deleteOne();
    res.json({ message: "note deleted" });
  } catch (error) {
    res.status(500).json({ message: "server error" });
  }
});

export default router;
