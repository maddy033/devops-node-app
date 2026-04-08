const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));

mongoose.connect('mongodb://mangodb:27017/devopsDB');

const Post = mongoose.model('Post', {
	    username: String,
	    content: String
});

app.get('/', (req, res) => {
	    res.send(`
	            <h2>Login</h2>
		            <form action="/login" method="POST">
			                <input name="username" placeholder="Enter username"/>
					            <button type="submit">Login</button>
						            </form>
							        `);
});

app.post('/login', (req, res) => {
	    const user = req.body.username;

	    res.send(`
	            <h2>Welcome ${user}</h2>
		            <form action="/post" method="POST">
			                <input type="hidden" name="username" value="${user}"/>
					            <textarea name="content"></textarea>
						                <button type="submit">Post</button>
								        </form>
									    `);
});

app.post('/post', async (req, res) => {
	    await Post.create({
		            username: req.body.username,
		            content: req.body.content
		        });
	    res.send("Post uploaded!");
});

app.listen(3000, () => {
	    console.log("Server running on port 3000");
});
