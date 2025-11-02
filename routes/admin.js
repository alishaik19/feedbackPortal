const express = require("express");
const router = express.Router();
const passport = require("passport");
const Admin = require("../models/admin");
const Feedback = require("../models/feedback"); // feedback model

// Login Page
router.get("/admin-login", (req, res) => {
  res.render("adminlogin/admin.ejs");
});

// Handle Login
router.post(
  "/admin/login",
  passport.authenticate("local", {
    failureRedirect: "/admin-login",
    failureFlash: "Wrong username or password",
  }),
  (req, res) => {
    req.flash("success", "Logged in successfully!");
    res.redirect("/admin/dashboard"); // redirect instead of render
  }
);

// Dashboard route
router.get("/admin/dashboard", async (req, res) => {
  if (!req.isAuthenticated()) {
    req.flash("error", "You must be logged in first!");
    return res.redirect("/admin-login");
  }

  const feedbacks = await Feedback.find({});
  res.render("adminlogin/dashboard", { user: req.user, feedbacks });
});

// Optional: Admin creation route (temporary)
router.get("/admin/create", async (req, res) => {
  try {
    const admin = new Admin({ username: "alibhai19" });
    await Admin.register(admin, "alibhai19");
    res.send("✅ Admin created successfully!");
  } catch (err) {
    res.send("❌ Admin creation failed. Maybe already exists.");
  }
});
router.get("/admin-logout", (req, res) => {
  req.logout(() => {
    req.flash("success", "Logged out successfully!");
    res.redirect("/admin-login");
  });
});

module.exports = router;
