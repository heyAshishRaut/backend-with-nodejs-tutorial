const fs = require("fs")
const filePath = "./tasks.json"

const command = process.argv[2]
const argument = process.argv[3]

const loadTask = () => {
    try {
        const dataBuffer = fs.readFileSync(filePath)
        const dataJSON = dataBuffer.toString()
        return JSON.parse(dataJSON)
    }
    catch(err){
        console.error(err)
        return []
    }
}

const saveTasks = (tasks) => {
    const dataJSON = JSON.stringify(tasks)
    fs.writeFileSync(filePath, dataJSON)
}

const listTasks = () => {
    const tasks = loadTask()
    tasks.forEach((task, index) => {
        console.log((index + 1) + ". " + task)
    })
}

const addTask = (task) => {
    const tasks = loadTask()
    tasks.push(task)
    saveTasks(tasks)
    console.log("Tasks saved")
    return
}

const removeTask = (task) => {
    const tasks = loadTask()
    tasks.splice(tasks.indexOf(task), 1)
    saveTasks(tasks)
    console.log("Tasks removed")
}

if(command === "add"){
    addTask(argument)
}
else if(command === "list"){
    listTasks()
}
else if(command === "remove"){
    removeTask(argument)
}
else {
    console.log("No task found.")
}