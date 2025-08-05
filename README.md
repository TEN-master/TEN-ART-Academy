# Django REST API for User Registration & Login

---

## 📁 Features

- ✅ Register with name, username, email, password
- 🔐 Password is securely hashed
- 📧 Login with either **email** or **username**
- ⚠️ Password validation (min 6 chars, 1 uppercase, 1 lowercase, 1 special char, 1 number)
- 🧑‍🏫 `is_author` boolean flag for access control
- 💥 Handles invalid inputs with proper messages

---

## 📌 API Endpoints

| Method | Endpoint                    | Description               |
|--------|-----------------------------|---------------------------|
| POST   | `/auth/api/register/`       | Register a new user       |
| POST   | `/auth/api/login/`          | Login with email/username |

---

## 📥 Register API

### 🔗 `POST /auth/api/register/`

#### ✅ Request:
```json
{
  "name": "Author",
  "username": "author1",
  "email": "author@example.com",
  "password": "Author@123",
  "confirm_password": "Author@123",
  "author": true
}
```

---

## 📥 Login API

### 🔗 `POST /auth/api/login/`

#### ✅ Request:
```json
{
"user_input":"author@example.com", # email or Username
"password": "Author@123"
}
```
