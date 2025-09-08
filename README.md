# 📋 Roster Generator

The **Roster Generator** is a full-stack web application built with **React (frontend)** and **Node.js + Express (backend)** that connects with **Google Sheets API**.  
It allows users to view roster data, select a preferred language, and generate automatic explanations of the roster in multiple languages.  

---

## 🚀 Features
- ✅ Fetches and displays roster data directly from Google Sheets  
- ✅ Multi-language support (English, Hindi, Japanese, French, German, etc.)  
- ✅ Auto-explanation generator based on selected language  
- ✅ Clean UI with inline CSS for industry-level showcase  
- ✅ Modular backend API (Express.js)  
- ✅ Ready to deploy and integrate  

---

## 🛠️ Tech Stack
### Frontend
- React.js (with Hooks)  
- Axios (for API calls)  
- Inline CSS styling  

### Backend
- Node.js  
- Express.js  
- Google Sheets API (for roster data)  

---

## 📂 Project Structure
roster-project/
roster-project/
├── backend/ # Express.js backend
│ ├── server.js # Main server file
│ ├── package.json
│
├── frontend/ # React frontend
│ ├── src/
│ │ ├── App.jsx # Main React component
│ │ ├── index.js
│ ├── package.json
│
├── .gitignore
└── README.md

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository
```bash
git clone https://github.com/your-username/roster-generator.git
cd roster-generator
2️⃣ Backend Setup
bash
Copy code
cd backend
npm install
Create a .env file in backend/ with your Google Sheets API credentials.

Start the backend:

bash
Copy code
node server.js
3️⃣ Frontend Setup
bash
Copy code
cd ../frontend
npm install
npm start
🌐 Usage
Open the app in your browser (http://localhost:3000).

The roster will be fetched from Google Sheets.

Select a language from the dropdown.

Click "Generate Explanation" to view the translated roster explanation.

📸 Screenshots
Roster Display

Explanation in Hindi

🤝 Contributing
Fork the project

Create your feature branch (git checkout -b feature/YourFeature)

Commit your changes (git commit -m "Add new feature")

Push to the branch (git push origin feature/YourFeature)

Open a Pull Request

📜 License


# ============================
# 🌍 Server Configuration
# ============================
PORT=5000

# ============================
# 🔑 Google Sheets API Config
# ============================
GOOGLE_PROJECT_ID=your-google-project-id
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYOUR_PRIVATE_KEY_CONTENT\n-----END PRIVATE KEY-----\n"
GOOGLE_CLIENT_EMAIL=your-service-account-email@your-project-id.iam.gserviceaccount.com
GOOGLE_SHEET_ID=your-google-sheet-id

# ============================
# 🤖 OpenAI Config (for explanation generation)
# ============================
OPENAI_API_KEY=your-openai-api-key


👨‍💻 Author
Abhay Raj Singh Mandloi
Freelancer & Founder @ Advitiya

🌐 Portfolio : https://portfolio-nu-wine-28.vercel.app/

💼 LinkedIn : https://www.linkedin.com/in/abhayraj-singh-mandloi-7960a8278/

📧 abhayrajsinghmandloi@gmail.com

yaml
Copy code

---
