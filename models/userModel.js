import mongoose from "mongoose";

const skillSchema = new mongoose.Schema({
  name: String,
  iconUrl: String
});

const projectSchema = new mongoose.Schema({
  title: String,
  description: String,
  imageUrl: String,
  link: String
});

const caseStudySchema = new mongoose.Schema({
  title: String,
  description: String,
  imageUrl: String
});

const userSchema = new mongoose.Schema({
  name: String,
  gender: String,
  age: Number,
  pronouns: String,
  profileImageUrl: String,
  email: String,
  phone: String,
  resumeUrl: String,
  visualResume: {
    videoUrl: String
  },
  selfIntroduction: [String],
  skills: [skillSchema],
  projects: [projectSchema],
  caseStudies: [caseStudySchema],
  socialLinks: {
    github: String,
    linkedin: String
  }
}, { timestamps: true });

export default mongoose.model("User", userSchema, "users");

