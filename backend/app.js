const express = require('express');
const app = express();
const path = require('path');
const cookieParser = require('cookie-parser');
const userModel = require("./models/user");
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const cors = require('cors');
app.use(cors());

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname,'public')));
app.use(cookieParser());



app.post('/sign', async (req,res) => {
    let { name, email, password } = req.body;
     const existingUser = await userModel.findOne({ email });

            if(existingUser){
    return res.json({
        success: false,
        message: "Account already exists"
    });
}
    

    bcrypt.genSalt(10, (err, salt) => {

        bcrypt.hash(password, salt, async (err, hash) => {

            const user = await userModel.create({
                name,
                email,
                password: hash,
                progress: {
    webdev: {
      completedTopics: []
    }
  }
            });

           


            console.log(user);

            let token = jwt.sign({ email }, "secret");

            res.cookie("token", token);

            res.json({
                success: true,
                message: "Login successful",
                name:user.name,
                email : user.email
            });

        });
    });
});
app.post("/login", async (req,res) => {
    let user = await userModel.findOne({email:req.body.email});

    console.log(user);
    if(!user){
        return res.json({
            success: false,
            message: "User not found"
        });
    }
    // if(!user) return res.send("something went wrong");

     bcrypt.compare(req.body.password,user.password, (err,result) => {
        if(result){
            return res.json({
                success: true,
                message: "✅ Login successful",
                 name: user.name
            });
        }

         else {return res.json({
            success: false,
            message: "❌ Incorrect password"
        // if(result) res.send("yes you can login");
        // else res.send("something went wrong");
    })}
});

   
});

app.post("/update-progress-webdev", async (req, res) => {

  const { email, topic } = req.body;

  const user = await userModel.findOne({ email });

  if (!user.progress.webdev.completedTopics.includes(topic)) {

    user.progress.webdev.completedTopics.push(topic);
    user.xp += 20; // Increase XP by 10 for each completed topic

    let today = new Date();
    

    if(user.lastActiveDate == null){
      user.streak = 1;
    }else{
      let difference = today.getTime() - user.lastActiveDate.getTime();
    difference = difference / (1000 * 3600 * 24); // Convert milliseconds to days
    difference = Math.floor(difference);

    
    if (difference == 0) {
      // User has already completed a topic today, do not increase streak
    } else if (difference == 1) {
      // User completed a topic yesterday, increase streak
      user.streak += 1;
    } else {
      // User missed a day, reset streak
      user.streak = 1;

    }}
    user.lastActiveDate = today;

    await user.save();
  }



  res.json({
    success: true,
    completedTopics: user.progress.webdev.completedTopics,
    userXp: user.xp,
    userStreak: user.streak
  });

});

app.get("/progress-webdev/:email", async (req, res) => {

  const user = await userModel.findOne({
    email: req.params.email
  });

  console.log("WEB ROUTE");

  console.log(user.progress.webdev.completedTopics);

//    console.log("Completed:", user.progress.webdev.completedTopics);

  res.json({
      completedTopics: user.progress.webdev.completedTopics
  
    });

  

});

// app dev - progress

app.post("/update-progress-appdev", async (req,res) => {
  const {email,topic} = req.body;
  const user = await userModel.findOne({email});

  if (!user.progress.appdev.completedTopics.includes(topic)) {

    user.progress.appdev.completedTopics.push(topic);
    user.xp += 20;

     let today = new Date();
   
    if(user.lastActiveDate == null){
      user.streak = 1;
    }else{
       let difference = today.getTime() - user.lastActiveDate.getTime();
    difference = difference / (1000 * 3600 * 24); // Convert milliseconds to days
    difference = Math.floor(difference);

   

    if (difference == 0) {
      // User has already completed a topic today, do not increase streak
    } else if (difference == 1) {
      // User completed a topic yesterday, increase streak
      user.streak += 1;
    } else {
      // User missed a day, reset streak
      user.streak = 1;

    }}
    user.lastActiveDate = today;

    await user.save();
  }



  res.json({
    success: true,
    completedTopics: user.progress.appdev.completedTopics,
    userXp:user.xp,
    userStreak: user.streak
  });

  if (!user) {
  return res.json({
    success: false,
    message: "User not found"
  });
}

});

app.get("/progress-appdev/:email", async (req, res) => {

  const user = await userModel.findOne({
    email: req.params.email
  });

  console.log("APP ROUTE");
  console.log(user.progress.appdev.completedTopics);

  

//    console.log("Completed:", user.progress.appdev.completedTopics);
  
//sends information to react
  res.json({
      completedTopics: user.progress.appdev.completedTopics
    });

});


// ai dev - progress

app.post("/update-progress-aidev", async (req,res) => {
  const {email,topic} = req.body;
  const user = await userModel.findOne({email});

  if (!user.progress.aidev.completedTopics.includes(topic)) {

    user.progress.aidev.completedTopics.push(topic);
    user.xp += 20;

     let today = new Date();
   
    if(user.lastActiveDate == null){
      user.streak = 1;
    }else{
       let difference = today.getTime() - user.lastActiveDate.getTime();
    difference = difference / (1000 * 3600 * 24); // Convert milliseconds to days
    difference = Math.floor(difference);

   

    if (difference == 0) {
      // User has already completed a topic today, do not increase streak
    } else if (difference == 1) {
      // User completed a topic yesterday, increase streak
      user.streak += 1;
    } else {
      // User missed a day, reset streak
      user.streak = 1;

    }}
    user.lastActiveDate = today;

    await user.save();
  }



  res.json({
    success: true,
    completedTopics: user.progress.aidev.completedTopics,
    userXp:user.xp,
    userStreak: user.streak
  });

  if (!user) {
  return res.json({
    success: false,
    message: "User not found"
  });
}

});

app.get("/progress-aidev/:email", async (req, res) => {

  const user = await userModel.findOne({
    email: req.params.email
  });

  console.log("AI ROUTE");
  console.log(user.progress.aidev.completedTopics);

  

//    console.log("Completed:", user.progress.appdev.completedTopics);
  
//sends information to react
  res.json({
      completedTopics: user.progress.aidev.completedTopics
    });

});


//dsa-progress

app.post("/update-progress-dsa", async (req,res) => {
  const {email,topic} = req.body;
  const user = await userModel.findOne({email});

  if (!user.progress.dsa.completedTopics.includes(topic)) {

    user.progress.dsa.completedTopics.push(topic);
    user.xp += 20;

     let today = new Date();
   
    if(user.lastActiveDate == null){
      user.streak = 1;
    }else{
       let difference = today.getTime() - user.lastActiveDate.getTime();
    difference = difference / (1000 * 3600 * 24); // Convert milliseconds to days
    difference = Math.floor(difference);

   

    if (difference == 0) {
      // User has already completed a topic today, do not increase streak
    } else if (difference == 1) {
      // User completed a topic yesterday, increase streak
      user.streak += 1;
    } else {
      // User missed a day, reset streak
      user.streak = 1;

    }}
    user.lastActiveDate = today;

    await user.save();
  }



  res.json({
    success: true,
    completedTopics: user.progress.dsa.completedTopics,
    userXp:user.xp,
    userStreak: user.streak
  });

  if (!user) {
  return res.json({
    success: false,
    message: "User not found"
  });
}

});

app.get("/progress-dsa/:email", async (req, res) => {

  const user = await userModel.findOne({
    email: req.params.email
  });

  console.log("DSA ROUTE");
  console.log(user.progress.dsa.completedTopics);

  

//    console.log("Completed:", user.progress.appdev.completedTopics);
  
//sends information to react
  res.json({
      completedTopics: user.progress.dsa.completedTopics
    });

});



//practice routes


app.post("/update-practice", async (req, res) => {

  const { email, topic, questionId, correct } = req.body;

  const user = await userModel.findOne({ email });

  if (!user) {
    return res.json({
      success: false,
      message: "User not found"
    });
  }

  // Create topic if it doesn't exist
  if (!user.practice[topic]) {
    user.practice[topic] = {
      completedQuestions: [],
      score: 0
    };
  }

  // Save question only once
  if (!user.practice[topic].completedQuestions.includes(questionId)) {

    user.practice[topic].completedQuestions.push(questionId);

    user.xp +=10;

    if (correct) {
      user.practice[topic].score += 10;  
    }

    let today = new Date();
    
    if(user.lastActiveDate == null){
      user.streak = 1;
    }else{
      let difference = today.getTime() - user.lastActiveDate.getTime();
    difference = difference / (1000 * 3600 * 24); // Convert milliseconds to days
    difference = Math.floor(difference);


    if (difference == 0) {
      // User has already completed a topic today, do not increase streak
    } else if (difference == 1) {
      // User completed a topic yesterday, increase streak
      user.streak += 1;
    } else {
      // User missed a day, reset streak
      user.streak = 1;

    }}
    user.lastActiveDate = today;

    await user.save();
  }

  res.json({
    success: true,
    completedQuestions: user.practice[topic].completedQuestions,
    score: user.practice[topic].score,
    userXp: user.xp,
    userStreak: user.streak
  });

});

app.get("/practice/:email/:topic", async (req, res) => {

  const { email, topic } = req.params;

  const user = await userModel.findOne({ email });

  if (!user) {
    return res.json({
      success: false,
      message: "User not found"
    });
  }

  res.json({
    completedQuestions:
      user.practice[topic]?.completedQuestions || [],

    score:
      user.practice[topic]?.score || 0,
      userXp : user.xp,
  });

});

app.get("/profile/:email", async (req, res) => {

  const { email } = req.params;

  const user = await userModel.findOne({ email });

  if (!user) {
    return res.json({
      success: false,
      message: "User not found"
    });
  }

  let totalQuestions = 0;
for(let i=0;i<Object.values(user.practice).length;i++){
  totalQuestions += Object.values(user.practice)[i].completedQuestions.length;
}

 let coursesEnrolled = 0;
  for(let i=0; i<Object.values(user.progress).length; i++){
    if(Object.values(user.progress)[i].completedTopics.length > 0){
      coursesEnrolled += 1;
    }
};

let coursesCompleted = 0;
for(let i=0; i<Object.values(user.progress).length; i++){
  if(Object.values(user.progress)[i].completedTopics.length === 7){
    coursesCompleted += 1;
  }}

  if(totalQuestions === 5){
    if(!user.achievements.includes("Problem Solver")){
      user.achievements.push("Problem Solver");
    }}

    if(user.streak >= 7 ){
      if(!user.achievements.includes("Streak Master")){
        user.achievements.push("Streak Master");
      }

    }
    if(user.xp >= 100){
      if(!user.achievements.includes("XP Master")){
        user.achievements.push("XP Master");
      }}

     const courseNames = {
  webdev: "Web Development",
  appdev: "App Development",
  aidev: "AI Development",
  dsa: "DSA in Java"
};

let pathchoosed = [];

Object.keys(user.progress).forEach((course) => {
  if (user.progress[course].completedTopics.length > 0) {
    pathchoosed.push(courseNames[course]);
  }
});

    
await user.save();

  res.json({
    success: true,
    totalQuestions,
    coursesEnrolled,
    xp: user.xp,
    streak: user.streak,
    coursesCompleted,
    achievements: user.achievements,
    pathchoosed
  });

  

});


app.listen(3000);

