// View single post
app.get("/posts/:id", (req, res) => {
  const post = posts.find((p) => p.id == req.params.id);

  if (!post) return res.status(404).send("Not found");

  res.json(post);
});
