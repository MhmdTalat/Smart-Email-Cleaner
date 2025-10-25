# 🧹 Gmail Cleaner – Delete Emails by Sender Automatically

Gmail Cleaner is a simple Google Apps Script project that helps you automatically delete (move to trash) emails from a specific sender in your Gmail inbox.  
You can set how many days of recent emails to keep — the script will search for older messages and move them to the trash.

---

## 🚀 Features
- 📨 Delete emails from any sender (e.g., `notifications@github.com`)
- 📆 Choose how many days of recent emails to keep
- 🧾 Simple web interface (HTML form)
- ⚙️ Uses official GmailApp API (secure & private)
- 🧠 Automatically avoids rate limits with batching

---

## 🧱 Project Structure


---

## 🧩 How It Works
1. You open the Gmail Cleaner web app.
2. Enter:
   - The email address you want to clean (e.g. `notifications@github.com`)
   - The number of days to keep (e.g. `365`)
3. Click **Start Delete**.
4. The script:
   - Searches Gmail threads from that sender
   - Moves them to the Trash in batches
   - Displays a success message with total deleted count

---

## 🧰 Technologies Used
- **Google Apps Script** (GmailApp, HtmlService, Utilities)
- **HTML5 / CSS3 / Vanilla JS** for frontend interface

---

## ⚙️ Setup Instructions

### 1️⃣ Open Google Apps Script
Go to [https://script.google.com/](https://script.google.com/) → click **New Project**.

### 2️⃣ Add Files
Create:
- `Code.gs` → paste backend code
- `index.html` → paste frontend HTML

### 3️⃣ Authorize Gmail Access
Run the function once manually (`deleteEmailsBySender`) → allow Gmail permissions.

### 4️⃣ Deploy as a Web App
- Click **Deploy → New deployment**
- Choose **Web app**
- Under settings:
  - **Execute as:** Me  
  - **Who has access:** Anyone
- Click **Deploy** and copy the generated link

That’s your live Gmail Cleaner app!

---

## 🧾 Example Use

1. Open your web app link.
2. Enter `notifications@github.com` as the sender.
3. Set days = `365`.
4. Click “Start Delete”.

💡 The app will remove all emails older than 365 days from that sender.

---

## 🧠 Notes
- The script **only deletes from your account** — it cannot access anyone else’s Gmail.
- Emails are **moved to Trash**, not permanently deleted immediately.
- Gmail automatically removes trash items after 30 days.
- Each batch handles 100 threads to avoid Google rate limits.

---

## 🧑‍💻 Author
**Muhammed Tallat Hassan Ahmed**  
📍 Cairo, Egypt  
🔗 [LinkedIn Profile](https://www.linkedin.com/in/muhammed-tallat-a440881b7/)  
💻 [GitHub Portfolio](https://github.com/MhmdTalat)

---

## 🪪 License
This project is open-source under the **MIT License**.  
You are free to use, modify, and share it with proper attribution.

---

### ⭐ If you like this project
Please give it a star ⭐ on GitHub — it helps others discover it!
