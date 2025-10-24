async function getItems() {
    var items = await (await fetch('/todo')).json();
    for (var uuid in items) {
        appendItem(uuid, items[uuid])
    }
}

function appendItem(uuid, item) {
        var todoList = document.getElementById('todo');
        var todoListElement = document.createElement("li");
        todoListElement.setAttribute("uuid", uuid)
        var todoListElementTask = document.createElement("b");
        var todoListElementDescription = document.createElement("p");
        var todoListElementDueBy = document.createElement("i");
        var todoListElementRemove = document.createElement("button");
        todoListElementRemove.appendChild(document.createTextNode("Done"));
        todoListElementRemove.setAttribute("onclick", `deleteItem("${uuid}")`)
        todoListElementTask.appendChild(document.createTextNode(item.task));
        todoListElement.appendChild(todoListElementTask)
        if (item.description !== undefined) {
            todoListElementDescription.appendChild(document.createTextNode(item.description));
            todoListElement.appendChild(todoListElementDescription)
        }
        if (item.dueBy !== undefined) {
            todoListElementDueBy.appendChild(document.createTextNode(item.dueBy));
            todoListElement.appendChild(todoListElementDueBy)
        }
        todoListElement.appendChild(todoListElementRemove)
        todoList.appendChild(todoListElement)
}

async function deleteItem(uuid) {
    await fetch(`/todo/${uuid}`, {
        method: "DELETE"
    });
    var todoList = document.getElementById('todo');
    for(var child of todoList.children) {
        if(child.getAttribute('uuid') == uuid) {
            todoList.removeChild(child);
        }
    }
}

async function putItem() {
    var itemTask = document.getElementById('task').value;
    var itemDescription = document.getElementById('description').value;
    var itemDueBy = document.getElementById('dueBy').value;
    var item = { task: itemTask, description: itemDescription, dueBy: itemDueBy };
    const uuid = await fetch('/todo', {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(item)
    });
    appendItem(uuid, item);
}

(async () => { getItems() })();