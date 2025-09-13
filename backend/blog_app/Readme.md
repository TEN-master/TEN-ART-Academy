

api Endpoints 

| Endpoint                                               | Description                            |
|--------------------------------------------------------|----------------------------------------|
| `http://localhost:8000/blog/api/posts/`                     | Get all published blog posts           |

| `http://localhost:8000/blog/api/posts/?category=concept`    | Get posts filtered by category name    |
| `http://localhost:8000/blog/api/posts/?category=game`       | Get posts filtered by category name    |
| `http://localhost:8000/blog/api/posts/?category=vfx`        | Get posts filtered by category name    |
| `http://localhost:8000/blog/api/posts/id/<id>/`             | Get a post by ID                       |

| `http://localhost:8000/blog/api/comments/`                  | Submit a new comment                   |

| `http://127.0.0.1:8000/blog/api/posts/create/`              | POST Create new blog                  |
| `http://127.0.0.1:8000/blog/api/posts/update/id/`           | PUT Update old blog                   |

