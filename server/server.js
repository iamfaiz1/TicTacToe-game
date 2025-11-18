
const express = require("express")

// login setup
const app = express()
const path = require("path");
const fs = require("fs/promises");
const cors = require("cors");

const PORT = 7001;
const dbpath = path.join(process.cwd(), 'db.json');

//------Middleware----------
// enables CORS for all routes
app.use(cors());
app.use(express.json());
// enables express to read files from request bodies




//----- Routess-------
app.get('/',(req,res) => {
  return res.send("hellow");
});

app.post("/login", async (req, res) => {
  try {
    const {username, password} = req.body;
    console.log('Login attempt recived on server');

    const fileData = await fs.readFile(dbpath);
    const data = JSON.parse(fileData);

    // finding user in users array
    const user = data.find(
      (u) => u.username === username && u.password === password
    );

    if (!user){
      console.log("login failed user not found");
      return res.status(401).json({success: false, message: "Invalid username or password"});
    }
    // login successful
    console.log('Login successful for:', user.username);
    res.status(200).json({ 
      success: true, 
      message: 'Login successful',
      username: user.username
    });
  }catch(err){
    console.err('server error during login', err);
    res.status(500).json({success: false, message: "Internal server error"});
  }
})

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`http://localhost:${PORT}`)
});







