const mongoose = require('mongoose');

mongoose.connect("mongodb://127.0.0.1:27017/testapp1");

const userSchema = mongoose.Schema ({
   name:String,
   email:String,
   password:String,
   xp: {
    type: Number,
    default: 0},

   streak: {
    type: Number,
    default: 0
   },
   achievements: {
    type: [String],
    default: []
   },

   lastActiveDate:{
    type:Date,
    default:null
   },

   pathchoosed: {
    type: [String],
    default: []
   },

    progress: {
    webdev: {
      completedTopics: {
        type: [String],
        default: []
        }
    },
    appdev: {
      completedTopics: {
        type: [String],
        default: []
        }
    },
    aidev: {
      completedTopics: {
        type: [String],
        default: []
        }
    },
     dsa: {
      completedTopics: {
        type: [String],
        default: []
        }
    },
    
  },

  practice: {
  HTML: {
    completedQuestions: {
      type: [Number],
      default: []
    },
    score: {
      type: Number,
      default: 0
    }
  },

  CSS: {
    completedQuestions: {
      type: [Number],
      default: []
    },
    score: {
      type: Number,
      default: 0
    }
  },
  JavaScript: {
    completedQuestions: {
      type: [Number],
      default: []
    },
    score: {
      type: Number,
      default: 0
    }
  },
  React: {
    completedQuestions: {
      type: [Number],
      default: []
    },
    score: {
      type: Number,
      default: 0
    }
  },
   Node: {
    completedQuestions: {
      type: [Number],
      default: []
    },
    score: {
      type: Number,
      default: 0
    }
  }
}

});

module.exports = mongoose.model("user", userSchema);

