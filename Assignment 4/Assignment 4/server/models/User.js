const bcrypt = require("bcryptjs");
const mongoose = require("mongoose");

class UserMethods {
  async setPassword(password) {
    this.passwordHash = await bcrypt.hash(password, 10);
  }

  comparePassword(password) {
    return bcrypt.compare(password, this.passwordHash);
  }
}

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  passwordHash: { type: String, required: true, select: false }
}, { timestamps: true });

userSchema.loadClass(UserMethods);

module.exports = mongoose.model("User", userSchema);
