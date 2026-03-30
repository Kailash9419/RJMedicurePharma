# Medicure Pharma - MERN Portal

A production-ready, high-trust medical service portal (Pharmacy, Home Nursing, Diagnostics Lab) built using the MERN Stack and modern UI aesthetics.

## Features
* 🏥 **Modern UI/UX**: Premium styling utilizing glassmorphism and subtle medical gradients via Tailwind CSS v3.
* ⚡ **Sticky WhatsApp Flow**: Optimized for instant patient conversions via "Chat on WhatsApp!" persistent buttons and auto-redirect fallbacks.
* 📝 **Multi-Step Service Form**: Interactive booking interface supporting Home Nursing, Diagnostics, and Pharmacy requests.
* 📩 **Automated Notifications**: `Nodemailer` integrated Express backend that automatically fires customized Patient details & Prescription uploads to the Admin's Email.
* ☁️ **MongoDB Integration**: Robust patient request logging in local or cloud MongoDB instances via Mongoose.

## Instructions for the Client (Local Setup)

### 1. Backend Setup (API & Database)
1. Open the `/backend` folder.
2. Create a `.env` file referencing the sample inside the folder and provide your actual `EMAIL_USER` (Gmail) and `EMAIL_PASS` (16-digit Google App Password).
3. Ensure MongoDB runs locally (or map `MONGODB_URI` to a cloud Atlas cluster).
4. Run:
```bash
npm install
node server.js
```
*(Runs securely on `http://localhost:5000`)*

### 2. Frontend Setup (React App)
1. Open the `/frontend` folder.
2. Edit the `.env` file so `VITE_ADMIN_WHATSAPP_NUMBER` matches the client's actual WhatsApp receiving number (e.g., 919876543210).
3. Run:
```bash
npm install
npm run dev
```
*(Runs on Vite's ultra-fast local server at `http://localhost:5173`)*
