import Note from "../models/noteModel.js";

// get All notes

export const getNotes = async (req, res) => {
  try {
    const notes = await Note.find().sort({ createdAt: -1 });
    res.status(200).json(notes);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// create note

export const createNote = async (req, res) => {
  try {
    const { title, content } = req.body;

    if (!title || !content) {
      return res.status(400).json({
        message: "Please add note title and content",
      });
    }

    const note = await Note.create({
      title,
      content,
    });

    res.status(201).json(note);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// update a note

export const updateNote = async (req, res) => {

  try {
      const note = await Note.findById(req.params.id);
  if (!note) return res.status(404).json({ message: "Note not found" });
  const updatedNote = await Note.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  res.status(200).json(updatedNote)
    
  } catch (error) {
    res.status(500).json({message:error.message})
  }


};

export const deleteNote = async (req,res)=>{
  try {
     const note = await Note.findById(req.params.id)
     if(!note)return res.status(404).json({message:'note not found'})
      await note.deleteOne()
    res.status(200).json({id:req.params.id,message:'Note removed'})
  } catch (error) {
    res.status(500).json({message:error.message})
  }
};
