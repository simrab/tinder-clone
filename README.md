## Overview

This test app uses [randomuser.me](https://randomuser.me/) to fetch a list of users. After all users are either liked or matched, a **Get More** button appears to reload the users.

---

### Matches Page

- Accessible via the bottom navigation
- Displays the list of matched users

---

### API Endpoints

To support matches, a quick API was created (see the `server` directory):

| Method | Endpoint    | Description                                                                 |
|--------|-------------|-----------------------------------------------------------------------------|
| POST   | `/matches`  | Add a match (pass the full `User` object from `src/types/user.type.ts`; only `id` is required) |
| GET    | `/matches`  | Get all matches (used in the matches view to retrieve saved matches)         |
| DELETE | `/matches`  | Reset the matches database                                                  |

---

### Running the Server

You need Docker. Run these commands:

```sh
docker build -t tinder-copy-server .
docker run -p 3000:3000 tinder-copy-server
```


### Swagger

There is also a swagger at: http://localhost:3000/api-docs


To run the test run npm run test

To run the project locally run npm run dev