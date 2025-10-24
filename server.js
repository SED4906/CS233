const express = require('express');
const cors = require('cors');
const serveStatic = require('serve-static');
const app = express();
const port = 3000;

var items = {"0":{task:"test"}};

app.use(express.json());
app.use(cors())
app.use(serveStatic("static"))

app.get('/todo', (req, res) => {
    res.send(items);
});

app.put('/todo', (req, res) => {
    let item = req.body;
    if (item.task === undefined) {
        res.status(400).send()
        return;
    }
    let data = { task: item.task.toString() };
    if (item.description !== undefined) {
        data.description = item.description.toString();
    }
    if (item.dueBy !== undefined) {
        data.dueBy = item.dueBy.toString();
    }
    let uuid = crypto.randomUUID();
    items[uuid] = data;
    res.send(uuid);
});

app.delete('/todo/:uuid', (req, res) => {
    delete items[req.params.uuid];
    res.send()
})

app.patch('/todo/:uuid', (req, res) => {
    if (items[req.params.uuid] === undefined) {
        res.status(400).send()
        return;
    }
    if (req.body.task !== undefined) {
        items[req.params.uuid].task = req.body.task.toString();
    }
    if (req.body.description !== undefined) {
        items[req.params.uuid].description = req.body.description.toString();
    }
    if (req.body.dueBy !== undefined) {
        items[req.params.uuid].dueBy = req.body.dueBy.toString();
    }
    res.send(items[req.params.uuid])
})

app.listen(port, () => {
    console.log(`Listening at http://localhost:${port}`);
})