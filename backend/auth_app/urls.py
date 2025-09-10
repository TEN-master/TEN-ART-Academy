from django.urls import path
from .views import register_user, login_user, UserView

urlpatterns = [
    path('register/', register_user, name = 'userRegister'),
    path('login/', login_user, name='userLogin'),
    path('users/', UserView.as_view())
]