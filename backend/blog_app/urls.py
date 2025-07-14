
# from django.urls import path
# from .views import (
#     PostListView, 
#     PostDetailView, 
#     post_list_html_view, 
#     post_detail_html_view
# )
# from .views_api import (
#     PostListAPI, 
#     PostByIdAPI, 
#     CommentCreateAPI
# )

# app_name = "blog"  

# urlpatterns = [
#     # HTML views (for browser)
#     path('posts/html/', post_list_html_view, name='post-list-html'),
#     path('posts/html/<int:id>/', post_detail_html_view, name='post-detail-html'),

#     # API views
#     path('posts/', PostListAPI.as_view(), name='post-list-api'),
#     path('posts/id/<int:id>/', PostByIdAPI.as_view(), name='post-by-id-api'),
#     path('comments/', CommentCreateAPI.as_view(), name='comment-create-api'),
# ]



from django.urls import path
from .views import post_list_html_view, post_detail_html_view
from .views_api import PostListAPI, PostDetailAPI, PostByIdAPI, CommentCreateAPI

app_name = "blog"

urlpatterns = [
    # HTML views
    path('posts/html/', post_list_html_view, name='post-list-html'),
    path('posts/html/<int:id>/', post_detail_html_view, name='post-detail-html'),

    # API views
    path('posts/', PostListAPI.as_view(), name='post-list-api'),
    path('posts/id/<int:id>/', PostByIdAPI.as_view(), name='post-by-id-api'),
    path('posts/<slug:slug>/', PostDetailAPI.as_view(), name='post-detail-api'),
    path('comments/', CommentCreateAPI.as_view(), name='comment-create-api'),
]
