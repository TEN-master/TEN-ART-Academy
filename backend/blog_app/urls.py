from django.urls import path
from .views import PostListView, PostDetailView
from .views_api import PostListAPI, PostDetailAPI, CommentCreateAPI, PostByIdAPI


app_name = "blog"

urlpatterns = [
    # web views 
    path('', PostListView.as_view(), name='post_list'),
    path('post/<slug:slug>/', PostDetailView.as_view(), name='post_detail'),
    
    # api views 
    path('api/posts/', PostListAPI.as_view(), name='post-list-api'),
    path('api/posts/id/<int:id>/', PostByIdAPI.as_view(), name='post-by-id-api'),

    path('api/posts/<slug:slug>/', PostDetailAPI.as_view(), name='post-detail-api'),
    path('api/comments/', CommentCreateAPI.as_view(), name='comment-create-api'),
]


         
# 1. List All Posts
# Method: GET

# fetch by slug 
# URL: http://127.0.0.1:8000/api/posts/


# 2. Get Post Detail by Slug
# Method: GET

# URL: http://127.0.0.1:8000/api/posts/<slug>/

# fetch by id 
# GET http://127.0.0.1:8000/api/posts/id/1/




# 3. Create a Comment
# Method: POST

# URL: http://127.0.0.1:8000/api/comments/


# Content-Type: application/json

# Body (raw JSON):
# {
#   "post": 1,
#   "name": "Jane Doe",
#   "email": "jane@example.com",
#   "body": "This is a test comment."
# }
