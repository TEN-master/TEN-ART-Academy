from django.conf import settings
from django.conf.urls.static import static
from django.urls import path
from .views import (
    UserCourseListCreateView,
    UserCourseDetailView,
    PublicCourseDetailView,
    courseDetailView
)

urlpatterns = [
    path('course-detail/', courseDetailView.as_view(), name='public-course-detail'),
    path('course-detail/<slug:slug>/', PublicCourseDetailView.as_view(), name='public-course-detail'),

    
    path('<str:username>/', UserCourseListCreateView.as_view(), name='user-course-list-create'),
    # /<username>/<slug>/ → Update, view, delete
    path('<str:username>/<slug:slug>/', UserCourseDetailView.as_view(), name='user-course-detail'),


]

urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)