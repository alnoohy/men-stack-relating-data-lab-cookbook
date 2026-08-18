const mongoose = require("mongoose");

// create the foodSchema
const foodSchema = new mongoose.Schema({
  name: { type: String, required: true },
});
// create the schema
const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
  },

  password: {
    type: String,
    required: true,
  },

  pentry: [foodSchema],
});

// initial the model

const User = mongoose.model("User", userSchema);

// export it
module.exports = User;
