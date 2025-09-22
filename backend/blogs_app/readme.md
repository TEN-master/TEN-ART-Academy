

api Endpoints 

| Endpoint                                               | Description                            |
|--------------------------------------------------------|----------------------------------------|

// dont work these api
| `http://localhost:8000/blog/api/posts/?category=concept`    | Get posts filtered by category name    |
| `http://localhost:8000/blog/api/posts/?category=game`       | Get posts filtered by category name    |
| `http://localhost:8000/blog/api/posts/?category=vfx`        | Get posts filtered by category name    |
| `http://localhost:8000/blog/api/posts/id/<id>/`             | Get a post by ID                       |


// work on these api
| `http://localhost:8000/blog/api/posts/`                     | Get all published blog posts           |
| `http://localhost:8000/blog/api/posts/id/<id>/`             | Get a post by ID                       |
| `http://localhost:8000/blog/api/posts/create/`              | Create post                            |
| `http://localhost:8000/blog/api/posts/delete/<int:pk>`      | Delete post by ID                      |
| `http://localhost:8000/blog/api/posts/update/<int:pk>`      | delete post by ID                      |
| `http://localhost:8000/blog/api/comments/`                  | Submit a new comment                   |
| `http://127.0.0.1:8000/blog/api/comments/delete/<int:pk>/`  | Delete comment by ID                   |
| 