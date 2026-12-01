# Mini-Twitter REST API (CSE343 Lab 8)

Node.js and Express backend. Data is kept in memory and is lost when the server restarts.

## Run

    npm install
    npm start

The server runs on `http://localhost:3000`. With it running, `npm test` in a second terminal sends 15 requests and checks each status code (needs Node 18 or later).

## API documentation

Request bodies are JSON (`Content-Type: application/json`). Errors look like `{"error": "post not found"}`.

| Method | Path | Purpose | Request body | Success | Errors |
| --- | --- | --- | --- | --- | --- |
| POST | /posts | Upload a post | name, content | 201, post | 400 |
| GET | /posts | Read all posts | none | 200, array of posts | none |
| GET | /posts/:id | Read one post | none | 200, post | 404 |
| PUT | /posts/:id | Edit a post | name, content | 200, post | 400, 404 |
| DELETE | /posts/:id | Delete a post and its comments | none | 204, empty | 404 |
| POST | /posts/:id/comments | Add a comment | comment | 201, comment | 400, 404 |
| GET | /posts/:id/comments | Read a post's comments | none | 200, array of comments | 404 |

All body fields are required, non-empty strings.

### Examples

`POST /posts`

    {"name": "Hello", "content": "My first post"}

Response `201`:

    {"id": 1, "name": "Hello", "content": "My first post"}

`POST /posts/1/comments`

    {"comment": "Nice post!"}

Response `201`:

    {"id": 1, "comment": "Nice post!"}
