// controllers/foods.js

//const express = require("express");
//const router = express.Router();

const User = require("../models/user.js");

const index = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    res.render("foods/index.ejs", { foods: user.foods });
  } catch (err) {
    res.redirect("/");
  }
};

// router logic will go here - will be built later on in the lab
const addNew = async (req, res) => {
  try {
    res.render("foods/new.ejs");
  } catch (error) {
    res.redirect("/");
  }
};

module.exports = {
  index,
  addNew,
};
