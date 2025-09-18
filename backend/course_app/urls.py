from django.conf import settings
from django.conf.urls.static import static
from django.urls import path
from .views import (
    UserCourseListCreateView,
    UserCourseDetailView,
    PublicCourseDetailView,
    FilteredCourseListView,
    FilteredCategoryAndTypeView,
    CourseDetailView
)

urlpatterns = [
    # General Public Views
    path('course-detail/', CourseDetailView.as_view(), name='public-course'),
    path('course-detail/<str:category_slug>/', FilteredCourseListView.as_view(), name='public-course-by-category'),
    path('course-detail/<str:category_slug>/<str:type_slug>/', FilteredCategoryAndTypeView.as_view(), name='public-course-by-category-and-type'),
    path('course-detail/<str:category_slug>/<str:type_slug>/<int:pk>/', PublicCourseDetailView.as_view(), name='public-course-detail-filtered'),

    # User-specific Views
    path('user/<int:user_id>/', UserCourseListCreateView.as_view(), name='user-course-list-create'),
    path('user/<int:user_id>/<int:pk>/', UserCourseDetailView.as_view(), name='user-course-detail'),
]


urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)