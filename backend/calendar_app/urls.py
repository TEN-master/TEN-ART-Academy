from django.urls import path
from .api_views import TermListAPIView, TermDetailAPIView  
from .views import term_list_view


app_name = 'calendar_app'

urlpatterns = [
    # API views
    path('terms/', TermListAPIView.as_view(), name='term-list'),
    path('terms/<int:pk>/', TermDetailAPIView.as_view(), name='term-detail'),

    # render html 
    path('terms/html/', term_list_view, name='term-list-html'),
]