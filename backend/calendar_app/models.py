from django.db import models
from django.utils import timezone


class Term(models.Model):
    SEASONS = [
        ('Winter', 'Winter'),
        ('Spring', 'Spring'),
        ('Summer', 'Summer'),
        ('Fall', 'Fall'),
    ]

    season = models.CharField(max_length=10, choices=SEASONS, unique=True)
    start_period = models.CharField(max_length=50)  
    end_period = models.CharField(max_length=50)    
    registration_start = models.DateField()
    registration_end = models.DateField()
    banner_image = models.ImageField(upload_to='term_banners/')

    @property
    def is_registration_open(self):
        today = timezone.now().date()
        return self.registration_start <= today <= self.registration_end

    @property
    def registration_status(self):
        today = timezone.now().date()
        if self.registration_start <= today <= self.registration_end:
            return "Register Now"
        elif today < self.registration_start:
            return "Keep Me Posted"
        return "Registration Ended"

    def __str__(self):
        return self.season
