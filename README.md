# WorkSphere Project

This project consists of two main parts:

* **WorkSphere/** → Frontend (Angular / Ionic)
* **Backend/** → Backend (Node.js / Express)

---

Database SQL file is located in the project root folder and can be imported directly into MySQL.

##  Project Structure

```
/
├── WorkSphere/   # Frontend (Angular / Ionic)
├── Backend/      # Backend (Node.js / Express)
├── .gitignore
└── README.md
└── worksphere.sql
```

---

##  Requirements

Make sure you have the following installed:

* Node.js (v18+ recommended)
* npm or pnpm
* Angular CLI (for frontend)
* MySQL (or your chosen database)

---

##  Backend Setup

###  Navigate to Backend folder

```bash
cd Backend
```

###  Install dependencies

```bash
npm install
```

###  Create `.env` file

Create a file named **`.env`** inside the `Backend` folder.

#### Example: `Backend/.env`

```env

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=worksphere_db

SECRET_KEY=your_secret_key
```

### Start backend server

```bash
npm run dev
```

Backend runs on:

```
http://localhost:3000
```

---

### Frontend (Ionic Standalone) Setup

### Navigate to WorkSphere folder

```
cd WorkSphere
```

### Install dependencies

```
npm install
```


### Run frontend

```
ionic serve
```

Frontend runs on:

http://localhost:8100

### Authentication Notes

Access token is stored in memory

Refresh token is stored as HttpOnly cookie


### Author

Sammy Navarro
WorkSphere Project