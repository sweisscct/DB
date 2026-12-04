const express = require("express"); 
const connectDB = require("./db");
require("dotenv").config();

console.log(process.env["TEST2"]);

const app = express();  
app.use(express.json()); 

app.post("/posts", async (req, res) => {  
    try {  
        const { author, title, content } = req.body;  
        const newPost = await postModel.createPost(author, currentPostId++, title, content);  
        res.status(201).json(newPost);  
    } catch (error) {  
        res.status(500).json({ error: error.message });  
    }  
});

const PORT = 3000;  
app.listen(PORT, () => {  
    console.log(`Server running on port ${PORT}`);  
});  