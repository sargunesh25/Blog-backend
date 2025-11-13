const User = require("../models/user");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

exports.Signup = async (req, res) => {
  const {email, password } = req.body;

  const hashed = await bcrypt.hash(password, 10);
  const user = await User.create({email, password: hashed });

  res.json({ message: "Signup successful ✅" });
};

exports.Login = async (req, res) => {
    const { email, password } = req.body;
  
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found ❌" });
  
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(401).json({ message: "Wrong password ❌" });
  
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
    res.json({ message: "Login successful ✅", token });
}