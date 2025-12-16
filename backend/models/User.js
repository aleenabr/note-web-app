import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

userSchema.pre("save", async function (next) {
  //pre-save hook to hash the password
  if (!this.isModified("password")) return next();
  const salt = await bcrypt.genSalt(10); //10 is the number of rounds of hashing, higher the number, more secure the password,salt is a random string of characters that is added to the password to make it more secure
  this.password = await bcrypt.hash(this.password, salt); //orginal plain text password is hashed and stored in the database,
  next();
});

userSchema.methods.matchPassword = async function (enteredPassword) {
  //this method is used to compare the entered password with the hashed password in the database
  return await bcrypt.compare(enteredPassword, this.password); //returns true if the passwords match, false otherwise
};

const User = mongoose.model("User", userSchema); // This is the model for the User collection in the database
export default User;
