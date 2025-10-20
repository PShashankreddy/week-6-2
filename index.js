const express=require('express');
const app=express();
const jwt=require("jsonwebtoken");
const JWT_SECRET="rsndomshashankstring";

const users=[];
app.use(express.json());

 
function signInHandler(req,res)
{
  const username=req.body.username;
  const password=req.body.password;

  let founduser=null;
  for(let i=0;i<users.length;i++)
  {
    if(users[i].username===username && users[i].password===password)
    {
      founduser=users[i];
    }
  }

  if(founduser)
  {
    const token= jwt.sign({
      username:username
    }, JWT_SECRET);   //convert their username to jwt token using JWT_SECRET
    founduser.token=token;
    res.json({
      message:"user signed in",
      token:token
    });
  }
  else{
    res.status(401).json({
      message:"invalid username or password"
    });
  }
}

function signUpHandler(req,res)
{
  const username=req.body.username;
  const password=req.body.password;
  users.push({
    username:username,
    password:password
  })

  res.json({
    message:"new user signed up"
  })
}


function auth(req,res,next)
{
  const token=req.headers.token;
  const decodedData=jwt.verify(token,JWT_SECRET);
  
  if(decodedData.username)
  {
    req.username=decodedData.username;
    next();
  }
  else{
     res.json({
      message:"You are not logged in"
     })
  }

}

app.post('/signin',signInHandler);
app.post('/signup',signUpHandler);

app.get('/me', auth, (req, res) => {
  let foundUser = null; 

  for (let i = 0; i < users.length; i++) {
    if (users[i].username === req.username) {
      foundUser = users[i];
      break;
    }
  }

  if (!foundUser) {
    return res.status(404).json({
      message: "User not found"
    });
  }

  res.json({
    username: foundUser.username,
    password: foundUser.password
  });
});


app.get("/todo",auth,function(req,res){

})

app.post("/todo",auth,function(req,res){

})

app.delete("/todo",auth,function(req,res){

})



app.listen(3000);