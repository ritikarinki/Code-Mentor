const mongoQuestions = [
  {
    id: 1,
    question: "What type of database is MongoDB?",
    options: [
      "Relational Database",
      "NoSQL Database",
      "Graph Database",
      "Key-Value Database"
    ],
    answer: "NoSQL Database"
  },
  {
    id: 2,
    question: "What is a collection in MongoDB?",
    options: [
      "A row in a table",
      "A group of documents",
      "A database server",
      "A schema"
    ],
    answer: "A group of documents"
  },
  {
    id: 3,
    question: "Which method inserts a single document?",
    options: [
      "insertOne()",
      "insert()",
      "addOne()",
      "create()"
    ],
    answer: "insertOne()"
  },
  {
    id: 4,
    question: "Which method retrieves all matching documents?",
    options: [
      "find()",
      "findOne()",
      "get()",
      "select()"
    ],
    answer: "find()"
  },
  {
    id: 5,
    question: "Which method updates one document?",
    options: [
      "updateOne()",
      "modifyOne()",
      "changeOne()",
      "replace()"
    ],
    answer: "updateOne()"
  },
  {
    id: 6,
    question: "Which operator is used to compare greater than?",
    options: [
      "$gt",
      "$lt",
      "$eq",
      "$gte"
    ],
    answer: "$gt"
  },
  {
    id: 7,
    question: "Which method deletes one document?",
    options: [
      "deleteOne()",
      "removeOne()",
      "delete()",
      "dropOne()"
    ],
    answer: "deleteOne()"
  },
  {
    id: 8,
    question: "Which tool provides a GUI to manage MongoDB databases?",
    options: [
      "MongoDB Studio",
      "MongoDB Compass",
      "MongoDB Workbench",
      "Mongo Explorer"
    ],
    answer: "MongoDB Compass"
  },
  {
    id: 9,
    question: "What is Mongoose?",
    options: [
      "A frontend framework",
      "A MongoDB ODM for Node.js",
      "A database server",
      "A testing library"
    ],
    answer: "A MongoDB ODM for Node.js"
  },
  {
    id: 10,
    question: "Which method finds a document by its ID?",
    options: [
      "findById()",
      "findId()",
      "getById()",
      "searchById()"
    ],
    answer: "findById()"
  }
];

export default mongoQuestions;