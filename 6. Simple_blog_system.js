let posts = [
  { id: 1, title: "Post 1", content: "Content 1" },
  { id: 2, title: "Post 2", content: "Content 2" },
];

// List all posts
app.get("/posts", (req, res) => {
  res.json(posts);
});
