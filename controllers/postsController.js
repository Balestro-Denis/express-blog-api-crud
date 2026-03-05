const posts = require("../data/posts");

// INDEX
function index(req, res) {
  res.json(posts);
}

// SHOW
function show(req, res) {
  const id = parseInt(req.params.id);
  const post = posts.find((p) => p.id === id);
  res.json(posts);
}
//
// CREATE
function store(req, res) {
  const newPost = {
    id: posts.length + 1,
    title: req.body.title,
    content: req.body.content,
    image: req.body.image,
  };
  posts.push(newPost);
  res.status(201).json(newPost);
}

// UPDATE
function update(req, res) {
  const id = parseInt(req.params.id);

  const post = posts.find((p) => p.id === id);

  if (!post) {
    return res.status(404).json({
      error: "Post non trovato",
    });
  }

  post.title = req.body.title; // Post modificato
  post.content = req.body.content; // Nuovo contenuto
  post.image = req.body.image;

  res.json(post);
}

// DELETE
function destroy(req, res) {
  const id = parseInt(req.params.id);

  const newPosts = posts.filter((p) => p.id !== id);

  console.log(newPosts);

  res.sendStatus(204);
}

module.exports = {
  index,
  show,
  store,
  update,
  destroy,
};
