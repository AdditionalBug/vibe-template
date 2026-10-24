# Local Environment Setup Guide

## Prerequisites
Ensure the following tools are installed on your workstation:
- **Node.js** (v18.x or v20.x LTS recommended)
- **Git**
- **npm** / **yarn** / **pnpm**

## Step-by-Step Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd soul
```

### 2. Configure Environment Variables
Copy the template environment file to `.env`:
```bash
cp .env.example .env
```
Update `.env` with your local secrets and configuration values.

### 3. Install Dependencies
```bash
npm install
```

### 4. Run Development Server
```bash
npm run dev
```

### 5. Run Test Suite
```bash
npm test
```
