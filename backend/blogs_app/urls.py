from django.urls import path
from .views import post_list_html_view, post_detail_html_view
from .views_api import PostListAPI, PostDetailAPI, PostByIdAPI, CommentCreateAPI

from .views import PostCreateAPIView, PostUpdateAPIView

from rest_framework.routers import DefaultRouter
from .views import PostViewSet, CommentDeleteView, PostDeleteAPIView

router = DefaultRouter()
router.register(r'posts', PostViewSet, basename='post')

urlpatterns = router.urls


app_name = "blogs"

urlpatterns = [
    # HTML views
    path('posts/html/', post_list_html_view, name='post-list-html'),
    path('posts/html/<int:id>/', post_detail_html_view, name='post-detail-html'),

    #create & update
    path("posts/create/", PostCreateAPIView.as_view(), name="post-create-api"),
    path("posts/update/<int:pk>/", PostUpdateAPIView.as_view(), name="post-update-api"),

    path("posts/delete/<int:pk>/", PostDeleteAPIView.as_view(), name="post-delete"),
    
    # delete comment
    path('comments/delete/<int:pk>/', CommentDeleteView.as_view(), name='comment-delete'),
    # post comment
    path('comments/', CommentCreateAPI.as_view(), name='comment-create-api'),

    # API views
    path('posts/', PostListAPI.as_view(), name='post-list-api'),
    path('posts/id/<int:id>/', PostByIdAPI.as_view(), name='post-by-id-api'),
    



]