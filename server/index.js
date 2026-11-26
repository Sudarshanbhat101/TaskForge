const express = require("express");
const app = express();
const PORT = 5000 ;
app.get("/", (req,res)=>{
    res.send("taskforge api is rning");
}
  );
  app.listen(PORT, ()=>{
    console.log("server is rnning");
  });

