## **Public Endpoints**

| Method | Endpoint | Description |
|---|---|---|
| GET | `http://localhost:8000/course/api/course-detail/` | Get a list of all public courses |
| GET | `http://localhost:8000/course/api/course-detail/<str:category_slug>/` | Get a list of all public courses for a specific category. For categories with spaces (e.g., 'Concept Art'), the URL should use a hyphen (e.g., `Concept-Art`). |
| GET | `http://localhost:8000/course/api/course-detail/<str:category_slug>/<str:type_slug>/` | Get a list of all articles for a specific type of category within a given category. Uses hyphens for spaces in both slugs. |
| GET | `http://localhost:8000/course/api/course-detail/<str:category_slug>/<str:type_slug>/<int:pk>/` | Get details for a specific article by its ID, ensuring it matches the provided category and type of category. |

---

## **User-Specific Endpoints**

| Method | Endpoint | Description |
|---|---|---|
| GET | `http://localhost:8000/course/api/user/<int:user_id>/` | Get list of courses for a specific user |
| POST | `http://localhost:8000/course/api/user/<int:user_id>/` | Create a new course for the given user |
| GET | `http://localhost:8000/course/api/user/<int:user_id>/<int:pk>/` | Get details of a course owned by the user |
| PUT | `http://localhost:8000/course/api/user/<int:user_id>/<int:pk>/` | Update a course owned by the user |
| PATCH | `http://localhost:8000/course/api/user/<int:user_id>/<int:pk>/` | Partially update a course owned by the user |
| DELETE | `http://localhost:8000/course/api/user/<int:user_id>/<int:pk>/` | Delete a course owned by the user |