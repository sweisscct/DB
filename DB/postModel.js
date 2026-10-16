const connectDB = require("./db");

// Insert a new posts  
async function createPost(author, id, title, content) {  
    const db = await connectDB();  
    const sql = "INSERT INTO posts (author, id, title, content) VALUES (?, ?, ?, ?)";  
    const [result] = await db.execute(sql, [author, id, title, content]);  
    return { author, id, title, content };  
}  

// Retrieve all posts  
async function getAllPosts() {  
    const db = await connectDB();  
    const sql = "SELECT * FROM posts";  
    const [posts] = await db.execute(sql);  
    return posts;  
}  

// Update a post by ID  
async function updatePost(author, id, title, content) {  
    const db = await connectDB();  
    const sql = "UPDATE posts SET author = ?, title = ?, content = ? WHERE id = ?";  
    await db.execute(sql, [author, title, content, id]);  
    return { author, title, content, id };  
}  

// Delete a post by ID  
async function deletePost(id) {  
    const db = await connectDB();  
    const sql = "DELETE FROM posts WHERE id = ?";  
    await db.execute(sql, [id]);  
    return { message: "Post deleted successfully" };  
}  

module.exports = { createPost, getAllPosts, updatePost, deletePost };  