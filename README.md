# Kristen Struening-Ryan | Fullstack Developer

> Building scalable web applications with a focus on modern DevOps and Type-safety.

[📄 Download My Resume](./public/KSR_Resume.pdf) | [🌐 Live Portfolio](https://portfolio-site-l4qw.onrender.com/) | [💼 LinkedIn](https://www.linkedin.com/in/kristen-struening-ryan-2794a33b2/)

---

## 🛠 Featured Project: FinVault

A fullstack dashboard designed to track assets and transactions with high data integrity.

### 🚀 Technical Highlights & Decisions

- **Deployment Architecture:** Orchestrated a dual-service deployment on **Render** using **Docker** and `render.yaml` (Blueprints).
- **Multi-Stage Docker Builds:** Implemented multi-stage builds to optimize image size and security, separating the build environment (Node 22) from the production server (Nginx/Node-slim).
- **Database Integrity:** Leveraged **Prisma ORM** with **PostgreSQL (Neon)**. Utilized Prisma Transactions to ensure atomic updates between asset rebalancing and transaction logging.
- **Type Safety:** Developed with **TypeScript** across the entire stack to catch errors during build-time rather than run-time.
- **CI/CD:** Configured automated deployment pipelines where environment variables are injected as build-arguments, ensuring seamless transitions from local development to production.

---

## 💻 Tech Stack

| Category         | Technologies                                 |
| ---------------- | -------------------------------------------- |
| **Frontend**     | React, TypeScript, Vite, Redux, Tailwind CSS |
| **Backend**      | Node.js, Express, Python                     |
| **Database/ORM** | PostgreSQL, Prisma, AWS RDS                  |
| **DevOps/Tools** | Docker, Render Blueprints, Git, Nginx        |

---

## 🔧 Deployment Workflow

To ensure environment parity, I utilize a containerized workflow:

1.  **Containerization:** Every service includes a `Dockerfile` to lock in Node versions and dependencies.
2.  **Orchestration:** `render.yaml` defines the infrastructure-as-code, managing the handshake between the React frontend and Express backend.
3.  **Security:** Secrets and API keys (like JWT_SECRET and FINNHUB_KEY) are managed via encrypted environment variables, never hardcoded.

---

### 📬 Let's Connect!

I am currently looking for new opportunities in Fullstack Development. If you like what you see, feel free to reach out!
