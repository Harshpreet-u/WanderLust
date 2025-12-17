const express = require("express");
const wrapAsync = require("../utils/wrapAsync");
const router = express.Router();
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware.js");
const userController = require("../controllers/user.js");

router
  .route("/signup")
  .get(userController.renderSignUpForm)
  .post(wrapAsync(userController.signup));

// passport.auth is amiddleware thst helps verify if a user already exist, if the user does not exist then the middleware fails and pauses then and there and does not reach to the route's function(res, req) tp perform any task
// namin the controller as after login cuz the main login is handled by passport
router
  .route("/login")
  .get(userController.renderLoginForm)
  .post(
    saveRedirectUrl,
    passport.authenticate("local", {
      failureRedirect: "/login",
      failureFlash: true,
    }),
    wrapAsync(userController.afterLogin));

router.get("/logout", userController.logout);

module.exports = router;
