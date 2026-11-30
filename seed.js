import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import User from "./models/User.js";
import Item from "./models/Item.js";
dotenv.config();
await mongoose.connect(process.env.MONGO_URI);
const adminEmail = "admin@campus.edu";
let admin = await User.findOne({ email: adminEmail });
if (!admin) admin = await User.create({ name: "Portal Admin", email: adminEmail, password: await bcrypt.hash("Admin@123", 12), role: "admin" });
let demo = await User.findOne({ email: "student@campus.edu" });
if (!demo) demo = await User.create({ name: "Demo Student", email: "student@campus.edu", password: await bcrypt.hash("Student@123", 12) });
const examples = [
 ["Black wallet","Accessories","Black leather wallet with a student bus pass inside.","Central Library","lost"],
 ["Scientific calculator","Electronics","Casio scientific calculator with a small scratch on the back.","Block C, Room 204","found"],
 ["Blue water bottle","Other","Blue insulated bottle with a silver cap.","Sports Complex","lost"],
 ["Data Structures textbook","Books","Data Structures and Algorithms textbook, second edition.","Cafeteria","found"],
 ["Student ID card","ID Cards","University ID card in a transparent holder.","Main Auditorium","lost"],
 ["Grey laptop sleeve","Accessories","Grey 14-inch laptop sleeve with a zip pocket.","Computer Lab 2","found"],
 ["Wireless earbuds","Electronics","White wireless earbuds in a charging case.","Library Study Area","lost"],
 ["Black umbrella","Other","Foldable black umbrella with a wooden handle.","Admin Block","found"],
 ["Green backpack","Bags","Green backpack with a keychain attached.","Bus Parking Area","lost"],
 ["Blue checked shirt","Clothing","Blue and white checked shirt left after an event.","Seminar Hall","found"]
];
if (await Item.countDocuments() === 0) {
  await Item.insertMany(examples.map((x,i)=>({title:x[0],category:x[1],description:x[2],location:x[3],itemDate:new Date(Date.now()-i*86400000),type:x[4],owner:demo._id})));
}
console.log("Seed complete. Demo student: student@campus.edu / Student@123");
console.log("Admin: admin@campus.edu / Admin@123");
console.log("IMPORTANT: Change these demo passwords before deployment.");
await mongoose.disconnect();
