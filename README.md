# Animal Shelter 🐾

A web application built with the **MERN stack** to practice **CRUD operations, authentication, and role-based access** in a real-world–style workflow.

The app allows users to create an account or sign in using **Google authentication**, while staff roles manage animals through different stages before they become available for adoption.

---

## Features

### Authentication
- User registration and login
- Google OAuth sign-in
- Protected routes based on user roles

### Role-Based Workflow
- **Employees**
  - Add and manage animal records
  - Upload images and update basic information
- **Veterinarians**
  - Perform health checkups
  - Update medical status before animals are listed for adoption
- **Adoption-ready animals**
  - Only animals cleared by vets can be marked as available

### Core Functionality
- Full CRUD operations for animal records
- Image uploads using **Cloudinary**
- RESTful API with Express and MongoDB
- Clean separation of frontend and backend

---

## Tech Stack

### Frontend
- React
- JavaScript / TypeScript
- CSS / UI libraries

### Backend
- Node.js
- Express
- MongoDB

### Authentication & Services
- Google OAuth
- Cloudinary (image storage)

---

## Project Purpose

This project was created to:
- Practice **full CRUD workflows**
- Implement **authentication and authorization**
- Explore **role-based access control**
- Simulate a real-world application structure using MERN

---

## Getting Started

### Prerequisites
- Node.js
- MongoDB
- Google OAuth credentials
- Cloudinary account

### Installation
```bash
- backend
npm install
npm run dev

- frontend
npm install
npm run start
