require('dotenv').config()
const { Sequelize, DataTypes } = require('sequelize');
const express = require('express');
const cors = require('cors');
const serveStatic = require('serve-static');
const app = express();
const port = 3000;


const sequelize = new Sequelize(process.env.DB_NAME, process.env.DB_USER, process.env.DB_PASS, {
    host: 'localhost',
    dialect: 'postgres'
})

const TodoItem = sequelize.define(
    'TodoItem',
    {
        uuid: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
        },
        task: {
            type: DataTypes.STRING,
            allowNull: false
        },
        description: {
            type: DataTypes.STRING,
        },
        dueBy: {
            type: DataTypes.DATE,
        }
    }
);
TodoItem.sync()

app.use(express.json());
app.use(cors())
app.use(serveStatic("static"))

app.get('/todo', async (req, res) => {
    const result = await TodoItem.findAll();
    res.send(result.map((i)=>{return {uuid: i.uuid, task: i.task, description: i.description, dueBy: i.dueBy}}));
});

app.post('/todo', (req, res) => {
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
    const { uuid } = TodoItem.create(data);
    res.send(uuid);
});

app.delete('/todo/:uuid', async (req, res) => {
    await (await TodoItem.findByPk(req.params.uuid)).destroy();
    res.send()
})

app.patch('/todo/:uuid', (req, res) => {
    const data = {};
    if (req.body.task !== undefined) {
        data.task = req.body.task.toString();
    }
    if (req.body.description !== undefined) {
        data.description = req.body.description.toString();
    }
    if (req.body.dueBy !== undefined) {
        data.dueBy = req.body.dueBy.toString();
    }
    TodoItem.update(
        data,
        {
            where: {
                uuid: reportError.params.uuid
            }
        }
    )
    res.send()
})

app.listen(port, () => {
    console.log(`Listening at http://localhost:${port}`);
})