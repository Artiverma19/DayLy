# DayLy — AI Content Studio & Productivity Hub

DayLy is an AI-powered web application that brings content creation and everyday task planning together in one place. Generate platform-specific content with Google Gemini, organise tasks, break larger tasks into actionable subtasks, and use a Pomodoro timer with background lofi audio to support focused work.

<p align="center">
  <a href="https://dayly-wo1l.onrender.com/"><strong>Live Demo</strong></a>
  ·
  <a href="https://github.com/Artiverma19/DayLy"><strong>Source Code</strong></a>
</p>

> **Note:** The live application is hosted on Render. On a free instance, the service may spin down after inactivity, so the first request after a period of inactivity can take longer to load.

---

## Features

### ✍️ AI Content Studio
- Generate content for **LinkedIn, X (Twitter), Instagram, and email**.
- Use platform-specific prompts to adapt the format and tone.
- Choose whether to include relevant hashtags.
- Generate multiple content options.
- Copy the generated content for use on your preferred platform.

### ✅ Productivity Tracker
- Add tasks with a date, time, and energy level.
- View and manage tasks with status tracking.
- Update task status or delete tasks.
- Use **AI Breakdown** to turn a task into three actionable subtasks.
- View a daily briefing and track daily activity.

### ⏱️ Focus Tools
- Pomodoro focus timer.
- Lofi background audio.
- Browser-based task reminders.

### 📱 Responsive Interface
- Single-page interface built for desktop and mobile screens.
- Content Studio and Tracker sections in one application.

---

## Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | HTML5, CSS3, Vanilla JavaScript |
| Backend | Node.js, Express.js |
| AI Integration | Google Gemini API, `@google/genai` SDK |
| Middleware & Configuration | CORS, dotenv |
| Icons | Font Awesome |
| Containerisation | Docker, Node.js 20 Alpine |
| Deployment | Render |

**Architecture note:** The current repository uses vanilla JavaScript for the frontend. It does not currently use React or MongoDB.

---

## How It Works

1. The browser loads the frontend served by the Express application.
2. The frontend sends requests to the application's `/api` endpoints.
3. The Express backend calls the Gemini API using a server-side API key.
4. The backend returns the generated content or task breakdown to the frontend.

The Gemini API key is kept on the server and should never be placed in frontend code or committed to GitHub.

---

## Project Structure

```text
DayLy/
├── server.js
├── package.json
├── package-lock.json
├── Dockerfile
├── .dockerignore
├── .gitignore
├── routes/
│   ├── content.js
│   └── tracker.js
├── utils/
│   └── gemini.js
├── public/
│   ├── index.html
│   ├── style.css
│   └── app.js
└── data/
    └── tasks.json
```

---

## API Endpoints

### Content

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/content/generate` | Generates content for the selected platform. Returns a JSON response containing the generated text. |

### Tracker

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tracker/list` | Returns the task list. |
| POST | `/api/tracker/add` | Adds a task. |
| PATCH | `/api/tracker/status/:id` | Updates a task's status. |
| DELETE | `/api/tracker/delete/:id` | Deletes a task. |
| POST | `/api/tracker/breakdown/:id` | Generates AI-powered subtasks for a task. |

---

## Run Locally

### Prerequisites
- [Node.js](https://nodejs.org/) 20 or later
- npm
- A Gemini API key from [Google AI Studio](https://aistudio.google.com/app/apikey)

### 1. Clone the repository

```bash
git clone https://github.com/Artiverma19/DayLy.git
cd DayLy
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the root directory:

```env
GEMINI_API_KEY=your_gemini_api_key
# Optional: choose a preferred Gemini model
# GEMINI_MODEL=your_model_name
```

You can also use `GOOGLE_API_KEY` instead of `GEMINI_API_KEY`.

### 4. Start the development server

```bash
npm run dev
```

Or start the application normally:

```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Environment Variables

| Variable | Required | Purpose |
|---|---|---|
| `GEMINI_API_KEY` | Yes* | Gemini API authentication key. |
| `GOOGLE_API_KEY` | Yes* | Alternative environment variable for the Gemini API key. |
| `GEMINI_MODEL` | No | Adds a preferred Gemini model before the built-in fallback model list. |
| `PORT` | No | Server port. Defaults to `3000`; hosting platforms such as Render provide this automatically. |

*Provide at least one of `GEMINI_API_KEY` or `GOOGLE_API_KEY`.

---

## Docker

Build the image:

```bash
docker build -t dayly .
```

Run the container:

```bash
docker run -p 3000:3000 --env-file .env dayly
```

The Docker configuration uses Node.js 20 Alpine. The `.dockerignore` file excludes local dependencies and the `.env` file from the build context.

---

## Deployment

DayLy is deployed as a **Docker-based Web Service on Render**.

- **Live URL:** https://dayly-wo1l.onrender.com/
- **Repository:** https://github.com/Artiverma19/DayLy
- **Branch:** `master`
- **Runtime:** Docker
- **Environment variable:** Set `GEMINI_API_KEY` (or `GOOGLE_API_KEY`) in the Render dashboard.

To deploy your own instance:
1. Fork or connect this repository in Render.
2. Create a new **Web Service** and select the Docker runtime.
3. Add your Gemini API key in the service's Environment settings.
4. Deploy the service. Render supplies the `PORT` environment variable automatically.

---

## Current Limitations

- **Task persistence:** Tasks are currently held in an in-memory array by the backend. They are not stored in a connected database, so they can reset when the server process restarts or the service is redeployed.
- **No user accounts:** The current application does not include user authentication or separate task spaces for individual users.
- **AI availability:** Content generation and task breakdown depend on a valid Gemini API key, available model capacity, and API availability.

## Future Improvements

- Add persistent database storage for tasks.
- Introduce user authentication and individual task spaces.
- Add automated tests and stronger request validation.
- Improve error handling and API usage protection.

---

## Author

**Arti Verma**  
B.Tech — Industrial Internet of Things  
University School of Automation and Robotics, GGSIPU

---

If you find the project interesting, feel free to explore the repository and share feedback.
