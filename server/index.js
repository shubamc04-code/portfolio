import "dotenv/config";
import express from "express";
import cors from "cors";
import rateLimit from "express-rate-limit";
import mongoose from "mongoose";
import nodemailer from "nodemailer";

const {
  PORT = 5000,
  CLIENT_URL,
  MONGO_URI,
  SMTP_HOST,
  SMTP_PORT = 465,
  SMTP_USER,
  SMTP_PASS,
  MAIL_TO,
} = process.env;
const app = express();
app.use(cors({ origin: CLIENT_URL || true }));
app.use(express.json({ limit: "20kb" }));

const Message = mongoose.model(
  "Message",
  new mongoose.Schema(
    {
      name: String,
      email: String,
      subject: String,
      message: String,
    },
    { timestamps: true },
  ),
);

const mailer =
  SMTP_HOST && SMTP_USER && SMTP_PASS
    ? nodemailer.createTransport({
        host: SMTP_HOST,
        port: Number(SMTP_PORT),
        secure: Number(SMTP_PORT) === 465,
        auth: { user: SMTP_USER, pass: SMTP_PASS },
      })
    : null;

const clean = (s, max) =>
  String(s ?? "")
    .trim()
    .slice(0, max);
const esc = (s) =>
  s.replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );

app.get("/api/health", (_req, res) => res.json({ ok: true }));

app.post(
  "/api/contact",
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 5,
    message: { message: "Too many messages. Try again later." },
  }),
  async (req, res) => {
    const name = clean(req.body.name, 100),
      email = clean(req.body.email, 150),
      subject = clean(req.body.subject, 150),
      message = clean(req.body.message, 3000);
    if (
      name.length < 2 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      subject.length < 3 ||
      message.length < 10
    ) {
      return res
        .status(400)
        .json({ message: "Please fill all fields correctly." });
    }
    if (!mailer && mongoose.connection.readyState !== 1) {
      return res
        .status(503)
        .json({ message: "Contact service is not configured yet." });
    }
    try {
      if (mongoose.connection.readyState === 1)
        await Message.create({ name, email, subject, message });
      if (mailer) {
        await mailer.sendMail({
          from: `"Portfolio" <${SMTP_USER}>`,
          to: MAIL_TO || SMTP_USER,
          replyTo: email,
          subject: `[Portfolio] ${subject}`,
          text: `From: ${name} <${email}>\n\n${message}`,
          html: `<p><b>${esc(name)}</b> &lt;${esc(email)}&gt;</p><p>${esc(message).replace(/\n/g, "<br>")}</p>`,
        });
      }
      res.json({ message: "Message sent." });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Could not send your message." });
    }
  },
);

if (MONGO_URI)
  mongoose
    .connect(MONGO_URI)
    .then(() => console.log("MongoDB connected"))
    .catch((e) => console.error("MongoDB error:", e.message));
app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
