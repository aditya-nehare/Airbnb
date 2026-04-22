import User from "../models/user.js";

export const renderSignup = (req, res) => {
  res.render("user/signup");
};

export const signup = async (req, res, next) => {
  const { username, email, password } = req.body.user;

  if (!username || !email || !password) {
    req.flash("error", "All fields required");
    return res.redirect("/signup");
  }

  try {
    const existing = await User.findOne({ email });
    if (existing) {
      req.flash("error", "Email already registered");
      return res.redirect("/signup");
    }

    const user = new User({ username, email });
    const registeredUser = await User.register(user, password);

    req.login(registeredUser, (err) => {
      if (err) return next(err);
      res.redirect("/listings");
    });
  } catch (err) {
    req.flash("error", err.message);
    res.redirect("/signup");
  }
};

export const renderLogin = (req, res) => {
  res.render("user/login");
};

export const login = (req, res) => {
  req.flash("success", "Welcome back!");

  const redirectUrl = req.session.redirectUrl || "/listings";
  delete req.session.redirectUrl;

  res.redirect(redirectUrl);
};

export const logout = (req, res, next) => {
  req.logout((err) => {
    if (err) return next(err);

    req.flash("success", "Logged out");
    res.redirect("/");
  });
};
