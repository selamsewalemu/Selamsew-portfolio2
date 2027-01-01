import Contact from "../models/Contact.js";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitize(str) {
  if (typeof str !== "string") return "";
  return str.trim().replace(/<[^>]*>/g, "");
}

export const handleContactMessage = async (req, res) => {
  const rawName    = sanitize(req.body.name);
  const rawEmail   = sanitize(req.body.email);
  const rawSubject = sanitize(req.body.subject);
  const rawMessage = sanitize(req.body.message);

  if (!rawName || !rawEmail || !rawMessage) {
    return res.status(400).json({ error: "Name, email, and message are required." });
  }

  if (!EMAIL_REGEX.test(rawEmail)) {
    return res.status(400).json({ error: "A valid email address is required." });
  }

  try {
    // 1. Try to save to database if MongoDB is connected
    try {
      const newContact = new Contact({
        name: rawName,
        email: rawEmail,
        subject: rawSubject || "Portfolio Inquiry",
        message: rawMessage,
        ip: req.ip || req.socket.remoteAddress || "unknown",
      });
      await newContact.save();
    } catch (dbErr) {
      console.warn("Could not save to MongoDB (db offline or disconnected):", dbErr.message);
    }

    // 2. If BREVO_API_KEY is configured, dispatch transactional email
    if (process.env.BREVO_API_KEY && process.env.EMAIL_TO) {
      try {
        const response = await fetch("https://api.brevo.com/v3/smtp/email", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "api-key": process.env.BREVO_API_KEY,
          },
          body: JSON.stringify({
            sender: {
              name: `${rawName} (Portfolio Inquiry)`,
              email: process.env.EMAIL_FROM || "no-reply@selamsew-portfolio.com",
            },
            replyTo: { email: rawEmail, name: rawName },
            to: [{ email: process.env.EMAIL_TO, name: "Selamsew Alemu" }],
            subject: `[Portfolio] ${rawSubject || "New Message"} from ${rawName}`,
            textContent: `New message received from your portfolio:\n\nName: ${rawName}\nEmail: ${rawEmail}\nSubject: ${rawSubject || "N/A"}\nMessage:\n${rawMessage}`,
            htmlContent: `
              <div style="font-family: sans-serif; padding: 20px; line-height: 1.6; color: #1e293b;">
                <h2 style="color: #2563eb;">New Portfolio Message Received</h2>
                <p><strong>Sender Name:</strong> ${rawName}</p>
                <p><strong>Email Address:</strong> <a href="mailto:${rawEmail}">${rawEmail}</a></p>
                <p><strong>Subject:</strong> ${rawSubject || "Portfolio Contact"}</p>
                <div style="background: #f1f5f9; padding: 15px; border-left: 4px solid #2563eb; border-radius: 4px;">
                  <p><strong>Message:</strong></p>
                  <p>${rawMessage}</p>
                </div>
              </div>
            `,
          }),
        });

        if (!response.ok) {
          const errData = await response.json();
          console.error("Brevo API error:", errData);
        }
      } catch (emailErr) {
        console.error("Brevo API network exception:", emailErr.message);
      }
    }

    return res.status(200).json({
      success: true,
      message: "Thank you! Your message has been received successfully.",
    });
  } catch (error) {
    console.error("Contact handler error:", error.message);
    return res.status(500).json({ error: "Failed to process message." });
  }
};
