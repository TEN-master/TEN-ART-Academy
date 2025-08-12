## **Public Endpoints**

| Method | Endpoint                              | Description                     |
|--------|---------------------------------------|---------------------------------|
| GET    | `/course/api/course-detail/`                     | Get list of all public courses  |
| GET    | `/course/api/course-detail/<slug:slug>/`          | Get details of a public course by its slug |

---

## **User-Specific Endpoints**

| Method  | Endpoint                              | Description                                   |
|---------|---------------------------------------|-----------------------------------------------|
| GET     | `/course/api/<str:username>/`                    | Get list of courses for a specific user       |
| POST    | `/course/api/<str:username>/`                    | Create a new course for the given user        |
| GET     | `/course/api/<str:username>/<slug:slug>/`        | Get details of a course owned by the user     |
| PUT     | `/course/api/<str:username>/<slug:slug>/`        | Update a course owned by the user             |
| PATCH   | `/course/api/<str:username>/<slug:slug>/`        | Partially update a course owned by the user   |
| DELETE  | `/course/api/<str:username>/<slug:slug>/`        | Delete a course owned by the user             |

---

## **URL Parameters**

- **`<slug:slug>`** → Unique identifier for the course (slug format, e.g., `python-basics`).
- **`<str:username>`** → The username of the course owner.

---

