## 📁 Features

- ✅ Register with name, username, email, password
- 🔐 Password is securely hashed
- 📧 Login with either **email** or **username**
- ⚠️ Password validation (min 6 chars, 1 uppercase, 1 lowercase, 1 special char, 1 number)
- 🧑‍🏫 `author` boolean flag for access control
- 💥 Handles invalid inputs with proper messages

---

## 📌 API Endpoints

| Method |     Endpoint            | Description               |
|--------|-------------------------|---------------------------|
| GET    | `http://localhost:8000/auth/api/users/`      | List of users             |
| POST   | `http://localhost:8000/auth/api/register/`   | Register a new user       |
| POST   | `http://localhost:8000/auth/api/login/`      | Login with email/username |

---

## 📥 Register API

### 🔗 `POST /auth/api/register/`

#### ✅ Request:
```json
{
  "name": "Name of the User",
  "username": "Unique_username_id",
  "email": "email@example.com",
  "password": "Password@123",
  "confirm_password": "Password@123"
}
```

---

## 📥 Login API

### 🔗 `POST /auth/api/login/`

#### ✅ Request:
```json
{
  "user_input": "username or email",  #send the unique_username_id or User_emailId
  "password": "Password@123"
}
```