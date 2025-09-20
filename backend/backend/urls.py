
from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static

urlpatterns = [
    path('admin/', admin.site.urls),
    path("course/api/", include("course_app.urls")),
    path('blog/api/', include(('blog_app.urls', 'blog'), namespace='blog')),
    path('calendar/api/', include('calendar_app.urls')),
    path('auth/api/', include('auth_app.urls')),
    path('blogs/api/', include('blogs_app.urls'), name='blog-list-create'),
    # path('blogs/api/', BlogListCreateView.as_view(), name='blog-list-create'),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
