from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import CourseDetailsViewSet

router = DefaultRouter()
router.register(r'courses', CourseDetailsViewSet)

urlpatterns = [
    path('api/', include(router.urls)),
] 