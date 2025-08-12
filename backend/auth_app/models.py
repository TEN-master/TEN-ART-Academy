from django.db import models

class Register(models.Model):
    name = models.CharField(max_length=250, blank=False, null=False)
    username = models.CharField(max_length=250, unique=True, blank=False, null=False)
    email = models.EmailField(unique=True, blank=False, null=False)
    password = models.CharField(max_length=128)  # Hashed password
    author = models.BooleanField(default=False)  # 0 = normal user, 1 = author

    def __str__(self):
        return self.username
