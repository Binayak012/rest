const express = require('express');       // load express module
const nedb = require("nedb-promises");    // load nedb module

const app = express();                    // init app
const db = nedb.create('users.jsonl');    // init db

app.use(express.static('public'));        // enable static routing to "./public" folder

//TODO:
// automatically decode all requests from JSON and encode all responses into JSON


//TODO:
// create route to get all user records (GET /users)
//   use db.find to get the records, then send them
//   use .catch(error=>res.send({error})) to catch and send errors

//TODO:
// create route to get user record (GET /users/:username)
//   use db.findOne to get user record
//     if record is found, send it
//     otherwise, send {error:'Username not found.'}
//   use .catch(error=>res.send({error})) to catch and send other errors

//TODO:
// create route to register user (POST /users)
//   ensure all fields (username, password, email, name) are specified; if not, send {error:'Missing fields.'}
//   use findOne to check if username already exists in db
//     if username exists, send {error:'Username already exists.'}
//     otherwise,
//       use insertOne to add document to database
//       if all goes well, send returned document
//   use .catch(error=>res.send({error})) to catch and send other errors

//TODO:
// create route to update user doc (PATCH /users/:username)
//   use updateOne to update document in database
//     updateOne resolves to 0 if no records were updated, or 1 if record was updated
//     if 0 records were updated, send {error:'Something went wrong.'}
//     otherwise, send {ok:true}
//   use .catch(error=>res.send({error})) to catch and send other errors

//TODO:
// create route to delete user doc (DELETE /users/:username)
//   use deleteOne to update document in database
//     deleteOne resolves to 0 if no records were deleted, or 1 if record was deleted
//     if 0 records were deleted, send {error:'Something went wrong.'}
//     otherwise, send {ok:true}
//   use .catch(error=>res.send({error})) to catch and send other errors


app.use(express.json()); // ✅ decode JSON

// GET all users
app.get('/users', (req, res) => {
    db.find({})
        .then(docs => res.send(docs))
        .catch(error => res.send({ error }));
});

// GET one user
app.get('/users/:username', (req, res) => {
    db.findOne({ username: req.params.username })
        .then(doc => {
            if (doc) res.send(doc);
            else res.send({ error: 'Username not found.' });
        })
        .catch(error => res.send({ error }));
});

// POST register
app.post('/users', (req, res) => {
    const { username, password, email, name } = req.body;

    if (!username || !password || !email || !name)
        return res.send({ error: 'Missing fields.' });

    db.findOne({ username })
        .then(user => {
            if (user)
                return res.send({ error: 'Username already exists.' });

            return db.insert({ username, password, email, name })
                .then(doc => res.send(doc));
        })
        .catch(error => res.send({ error }));
});

// PATCH update
app.patch('/users/:username', (req, res) => {
    db.update(
        { username: req.params.username },
        { $set: req.body }
    )
        .then(n => {
            if (n === 0) res.send({ error: 'Something went wrong.' });
            else res.send({ ok: true });
        })
        .catch(error => res.send({ error }));
});

// DELETE user
app.delete('/users/:username', (req, res) => {
    db.remove({ username: req.params.username })
        .then(n => {
            if (n === 0) res.send({ error: 'Something went wrong.' });
            else res.send({ ok: true });
        })
        .catch(error => res.send({ error }));
});


// default route
app.use((req, res) => {
    res.status(404).send('Invalid URL.');
});

// start server
app.listen(3000,()=>console.log("Server started on http://localhost:3000"));
