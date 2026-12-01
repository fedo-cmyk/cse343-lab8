const express = require("express");
const app = express();

// Allow the React front end (a different port) to call this server
app.use((req, res, next) => {
  res.set("Access-Control-Allow-Origin", "*");
  res.set("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE");
  res.set("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.status(204).end();
  next();
});
app.use(express.json());

// In-memory storage (cleared when the server restarts)
const posts = [];
const comments = {}; // postId -> array of comments
let nextPostId = 1;
let nextCommentId = 1;

const isText = (value) => typeof value === "string" && value.trim() !== "";
const findPost = (id) => posts.find((p) => p.id === Number(id));

// Upload a post
app.post("/posts", (req, res) => {
  const { name, content } = req.body || {};
  if (!isText(name) || !isText(content)) {
    return res.status(400).json({ error: "name and content are required" });
  }
  const post = { id: nextPostId++, name, content };
  posts.push(post);
  comments[post.id] = [];
  res.status(201).json(post);
});

// Read all posts
app.get("/posts", (req, res) => {
  res.json(posts);
});

// Read one post
app.get("/posts/:id", (req, res) => {
  const post = findPost(req.params.id);
  if (!post) return res.status(404).json({ error: "post not found" });
  res.json(post);
});

// Edit a post
app.put("/posts/:id", (req, res) => {
  const post = findPost(req.params.id);
  if (!post) return res.status(404).json({ error: "post not found" });
  const { name, content } = req.body || {};
  if (!isText(name) || !isText(content)) {
    return res.status(400).json({ error: "name and content are required" });
  }
  post.name = name;
  post.content = content;
  res.json(post);
});

// Delete a post and its comments
app.delete("/posts/:id", (req, res) => {
  const post = findPost(req.params.id);
  if (!post) return res.status(404).json({ error: "post not found" });
  posts.splice(posts.indexOf(post), 1);
  delete comments[post.id];
  res.status(204).end();
});

// Add a comment to a post
app.post("/posts/:id/comments", (req, res) => {
  const post = findPost(req.params.id);
  if (!post) return res.status(404).json({ error: "post not found" });
  const { comment } = req.body || {};
  if (!isText(comment)) {
    return res.status(400).json({ error: "comment is required" });
  }
  const newComment = { id: nextCommentId++, comment };
  comments[post.id].push(newComment);
  res.status(201).json(newComment);
});

// Read the comments of a post
app.get("/posts/:id/comments", (req, res) => {
  const post = findPost(req.params.id);
  if (!post) return res.status(404).json({ error: "post not found" });
  res.json(comments[post.id]);
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
