import http from 'http'
import App from './app.js'
import 'dotenv/config';
//No need beacause express is do this
/*const server = http.createServer((req,res)=>{
 const data = { message: "api starting", status: "success" };

  res.writeHead(200, { "Content-Type": "application/json" }); // JSON header
  res.end(JSON.stringify(data));
})
*/
const port = process.env.PORT;

App.listen(port,()=>{
    console.log(`server is starting on port ${port}`);
})