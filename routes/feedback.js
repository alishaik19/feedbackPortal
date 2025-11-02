const express = require("express");
const router = express.Router();
const Feedback = require("../models/feedback");
const wrapAsync = require("../utils/wrapAsync");
const places = [
  {
    name: "Taj Mahal",
    location: "Agra, India",
    image: "/images/tajmahal.avif",
    desc: "The iconic white marble mausoleum.",
  },
  {
    name: "Eiffel Tower",
    location: "Paris, France",
    image: "/images/eiffelTower.jpeg",
    desc: "Famous iron tower with panoramic views.",
  },
  {
    name: "Great Wall",
    location: "China",
    image: "/images/greatWall.jpeg",
    desc: "Ancient wall stretching across mountains.",
  },
  {
    name: "Santorini",
    location: "Greece",
    image: "/images/Santorini.jpeg",
    desc: "Picturesque white buildings with blue domes.",
  },
  {
    name: "Machu Picchu",
    location: "Peru",
    image: "/images/MachuPicchu.jpeg",
    desc: "Incan citadel set high in the Andes.",
  },
  {
    name: "Marine Drive",
    location: "Mumbai",
    image: "/images/marineDrive.jpeg",
    desc: "Marine Drive, Mumbai’s iconic seaside promenade, is known as the 'Queen Necklace' ",
  },
  {
    name: "Gateway of India",
    location: "Mumbai",
    image: "/images/gateWay.jpeg",
    desc: "A historic arch monument built during the British era, overlooking the Arabian Sea in Apollo Bunder, Colaba",
  },
  {
    name: "Chhatrapati Shivaji Maharaj Terminus (CST)",
    location: "Mumbai",
    image: "/images/csmt.jpeg",
    desc: "A UNESCO World Heritage Site and stunning Victorian Gothic railway station located in Fort.",
  },
];
router.get("/feedback", (req, res) => {
  res.render("feedback/feedback.ejs", { places });
});
router.post(
  "/submit-feedback",
  wrapAsync(async (req, res) => {
    let { name, email, rating, message } = req.body;
    const newFeedback = new Feedback({ name, email, rating, message });
    await newFeedback.save();
    req.flash("success", "Submitted!");
    res.redirect("/feedback");
  })
);
module.exports = router;
