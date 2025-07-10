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


         
