//step-1 import json server
const jsonServer = require('json-server')

//create an new server aplication using jsonserver
const restServer = jsonServer.create()

//setup the path for db.json
const router = jsonServer.router('db.json')

//creating middlewar used by json-server
const middleware = jsonServer.defaults()

//setup post for db.json
const port = 3001

//use in sever
restServer.use(middleware)
restServer.use(router)

//to run the server
restServer.listen(port,()=>{
    console.log(`JSON server is running on port ${port}`)
})