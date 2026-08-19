// controllers/users.js
const User = require("../models/user.js");

// GET /users
const index = async (req, res) => {
  try {
    const allUsers = await User.find({});
    res.render("users/index.ejs", { allUsers });
  } catch (error) {
    console.log(error);
    res.redirect("/");
  }
};

// GET /users/:userId
const show = async (req, res) => {
  try {
    const communityUser = await User.findById(req.params.userId);
    res.render("users/show.ejs", { communityUser });
  } catch (error) {
    console.log(error);
    res.redirect("/users");
  }
};

module.exports = {
  index,
  show,
};
