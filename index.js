// // console.log("this is the entry point of the backend server");
// import { createServer } from 'node:http';
// import fs from 'node:fs';
// import pug from 'pug';

// const server = createServer((req, res) => {
//   const  requestUrl=req.url;
//   if (requestUrl === '/about') {


//     /*

//     if (req.url === "/about") {
//   fs.readFile("./index.html", (err, data) => {
//     if (err) {
//       res.status(500).send("Could not read the page");
//       return;
//     }

//     res.send(data);
//   });
// }
//     */
//     try {
//       const html = pug.renderFile('template.pug', {
//         name: 'Santu Yadav',
//         age:22,
//         address:'janakpurdham'
//       });
//       res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
//       res.end(html);
//     } catch (err) {
//       console.error(err);
//       res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
//       res.end('Could not render the about page');
//     }
//     return;
//   }

//   res.writeHead(200, { 'Content-Type': 'text/plain' });
//   res.end('Hello World!\n');
// });

// // starts a simple http server locally on port 3000
// server.listen(3000, '127.0.0.1', () => {
//   console.log('Listening on 127.0.0.1:3000');
// });

// // run with `node index.js`

require('dotenv').config();
const express = require('express');
const app = express()
const port = process.env.PORT;
const indexRoutes=require('./routes/index.route')
const connectDB=require('./config/db');
app.use(express.json());


app.get('/', (req, res) => {
  res.send('Hello from server!')
})
app.get('/about',(req,res)=>{
  res.json({
    name:"santu yadav",
    age:22,
    address:"Jankpurdham"
  })

})

app.use('/api',indexRoutes)

async function startServer() {
  try {
    await connectDB();
    app.listen(port,()=>{
      
      console.log(`Server is running on http://localhost:${port}`)
    })
    
  } catch (error) {
    console.erro('Failed to start server.',error.message)
    process.exit(1);
    
  }
  
}
startServer();
