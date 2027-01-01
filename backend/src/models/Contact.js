import mongoose from "mongoose";

const contactSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      maxlength: 100,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      lowercase: true,
    },
    subject: {
      type: String,
      default: "Portfolio Inquiry",
      trim: true,
      maxlength: 200,
    },
    message: {
      type: String,
      required: [true, "Message content is required"],
      maxlength: 2000,
    },
    status: {
      type: String,
      enum: ["new", "read", "replied"],
      default: "new",
    },
    ip: {
      type: String,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

const Contact = mongoose.models.Contact || mongoose.model("Contact", contactSchema);

export default Contact;
