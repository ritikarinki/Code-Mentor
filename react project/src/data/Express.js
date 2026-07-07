const expressQuestions = [
  {
    id: 1,
    question: "What is Express.js?",
    options: [
      "A Node.js framework",
      "A database",
      "A frontend library",
      "A browser"
    ],
    answer: "A Node.js framework"
  },
  {
    id: 2,
    question: "Which command installs Express?",
    options: [
      "npm install express",
      "node install express",
      "npm express",
      "express install"
    ],
    answer: "npm install express"
  },
  {
    id: 3,
    question: "Which method starts the Express server?",
    options: [
      "app.run()",
      "app.listen()",
      "app.start()",
      "server.listen()"
    ],
    answer: "app.listen()"
  },
  {
    id: 4,
    question: "Which object is used to define routes in Express?",
    options: [
      "app",
      "req",
      "res",
      "router"
    ],
    answer: "app"
  },
  {
    id: 5,
    question: "Which method is used to handle GET requests?",
    options: [
      "app.post()",
      "app.get()",
      "app.fetch()",
      "app.request()"
    ],
    answer: "app.get()"
  },
  {
    id: 6,
    question: "What is middleware in Express?",
    options: [
      "A function executed between request and response",
      "A database",
      "A frontend component",
      "A routing library"
    ],
    answer: "A function executed between request and response"
  },
  {
    id: 7,
    question: "Which middleware parses JSON request bodies?",
    options: [
      "express.static()",
      "express.json()",
      "express.urlencoded()",
      "body.parse()"
    ],
    answer: "express.json()"
  },
  {
    id: 8,
    question: "How do you send a response to the client?",
    options: [
      "req.send()",
      "res.send()",
      "app.send()",
      "response.send()"
    ],
    answer: "res.send()"
  },
  {
    id: 9,
    question: "Which method serves static files?",
    options: [
      "express.files()",
      "express.static()",
      "app.staticFiles()",
      "res.static()"
    ],
    answer: "express.static()"
  },
  {
    id: 10,
    question: "Which object contains route parameters?",
    options: [
      "req.body",
      "req.query",
      "req.params",
      "res.params"
    ],
    answer: "req.params"
  }
];

export default expressQuestions;