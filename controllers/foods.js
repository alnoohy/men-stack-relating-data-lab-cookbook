// controllers/foods.js

//const express = require("express");
//const router = express.Router();

const User = require("../models/user.js");

const index = async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);

    res.render("foods/index.ejs", { pentry: user.pentry });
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

const create = async (req, res) => {
  const user = await User.findById(req.params.userId);
  console.log(user);

  try {
    user.pentry.push(req.body);
    await user.save();

    res.redirect(`/users/${user._id}/foods`);
  } catch (error) {
    console.log(error);
  }
};

const deleteFood = async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);
    user.pentry.pull(req.params.foodId);
    await user.save();

    res.redirect(`/users/${user._id}/foods`);
  } catch (err) {
    console.log(err);
    res.redirect("/");
  }
};

const show = async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);
    const food = user.pentry.id(req.params.foodId);

    console.log(user);
    console.log(food);

    res.render("foods/show.ejs", { food });
  } catch (error) {
    console.log(error);
  }
};

const edit = async (req, res) => {
  try {
    console.log("you hit the edit");
    const user = await User.findById(req.params.userId);
    const food = user.pentry.id(req.params.foodId);

    res.render("foods/edit.ejs", { food });
  } catch (error) {
    console.log(error);
  }
};

const updateFood = async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);
    const pentry = user.pentry.id(req.params.foodId);

    pentry.set(req.body);
    await user.save();

    res.redirect(`/users/${user._id}/foods`);
  } catch (error) {
    console.log(error);
    res.redirect("/");
  }
};

module.exports = {
  index,
  addNew,
  create,
  show,
  deleteFood,
  edit,
  updateFood,
};
