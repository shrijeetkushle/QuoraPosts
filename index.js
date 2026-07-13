const express = require("express");
const app = express();
const port = 3000;
const path = require("path");
const { v4: uuidv4 } = require('uuid');
const methodOverride = require("method-override");

app.use(express.urlencoded({ extended: true }));  //to send all types of data or files
app.use(methodOverride("_method"));

app.set("view engine","ejs");
app.set("views", path.join(__dirname, "views"));  //to use the views dir 

app.use(express.static(path.join(__dirname, "public")));  //to use the public dir
 
let posts=[
    {
        id: uuidv4(),
        username: "Shrijeet",
        content: "I love Coding!",
    },
    {
        id: uuidv4(),
        username: "Rahul",
        content: "I got Selected into microsoft and i am existed to work!",
    },
    {
        id: uuidv4(),
        username: "Ashish",
        content: "I got my first internship at google!",
    },
];

app.get("/posts", (req, res) => {
    res.render("index.ejs", { posts });
});

app.get("/posts/new", (req, res) => {
    res.render("new.ejs");
});

app.post("/posts", (req, res) => {
    let { username, content }=req.body;
    let id = uuidv4();
    posts.push({ id, username, content });
    res.redirect("/posts");
});

app.get("/posts/:id", (req, res) => {
    let{ id } = req.params;
    let post = posts.find((p) => id === p.id);
    res.render("show.ejs", { post });
});

app.patch("/posts/:id", (req, res) => {
    let { id } = req.params;
    let newContent = req.body.content;
    let post = posts.find((p) => id === p.id);
    post.content = newContent;
    console.log(post);
    res.redirect("/posts");
});

app.get("/posts/:id/edit", (req, res) => {
    let { id } = req.params;
    let post = posts.find((p) => id === p.id);
    res.render("edit.ejs", { post });
});

app.delete("/posts/:id", (req, res) => {
     let { id } = req.params;
     posts = posts.filter((p) => id !== p.id);
     res.redirect("/posts");
});
app.listen(port, () => {
    console.log("Listening to port : 3000");
});
