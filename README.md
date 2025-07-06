# TEN Art Academy

A Django-based art academy management system with course registration and blog functionality.

## Setup Instructions

### Prerequisites
- Python 3.8+
- pip

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd TEN-Art-Academy
   ```

2. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

3. **Navigate to backend**
   ```bash
   cd backend
   ```

4. **Run migrations**
   ```bash
   python manage.py makemigrations
   python manage.py migrate
   ```

5. **Create superuser (optional)**
   ```bash
   python manage.py createsuperuser
   ```

6. **Run the development server**
   ```bash
   python manage.py runserver
   ```

### Database Setup

The project uses SQLite by default. The database file (`db.sqlite3`) will be created automatically when you run migrations.

**Note**: The database file is not included in the repository for security reasons. Each developer should create their own local database.

### API Endpoints

#### Course API
- **Base URL**: `http://localhost:8000/course/api/`
- **All courses**: `GET /courses/`
- **Active courses**: `GET /courses/active_courses/`
- **Upcoming courses**: `GET /courses/upcoming_courses/`
- **Filter by skill level**: `GET /courses/by_skill_level/?level=Intermediate`

#### Admin Interface
- **URL**: `http://localhost:8000/admin/`
- **Use**: Manage courses, blog posts, and other data

### Project Structure

```
TEN-Art-Academy/
├── backend/
│   ├── blog_app/          # Blog functionality
│   ├── course_app/        # Course management
│   ├── backend/           # Django settings
│   └── manage.py
├── frontend/              # React frontend
├── requirements.txt       # Python dependencies
└── README.md
```

### Contributing

1. Create a new branch for your feature
2. Make your changes
3. Run tests if available
4. Submit a pull request

### License

[Add your license here] 