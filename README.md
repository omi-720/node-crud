# Book Management API


## Setup


1. `npm install`
2. `npm start` (or `npm run dev` if you have nodemon)


Server runs on `http://localhost:3000` by default.


## Example requests


- Get all books
- `GET /books`


- Get by id
- `GET /books/1`


- Create
- `POST /books` with JSON body `{ "title": "X", "author": "Y", "year": 2020 }`


- Update
- `PUT /books/1` with same shape as POST


- Delete
- `DELETE /books/1`


- Dynamic
- `GET /books/author/James%20Clear`
- `GET /books/year/2018`
- `GET /books/search/habit`
- `GET /books/author/James%20Clear/year/2018`


Notes:
- Routes are case-insensitive for matching author/title/search.
- You may also use query parameters on `/books` such as `?author=James%20Clear&year=2018&search=habit`.