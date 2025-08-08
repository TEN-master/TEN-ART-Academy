from django.db import models
from auth_app.models import Register
from django.utils.text import slugify

# Create your models here.

# CourseDetails model for storing course registration details
class CourseDetails(models.Model):
    user = models.ForeignKey(Register, default='', on_delete=models.CASCADE, related_name="courses")

    course_name = models.CharField(max_length=500, unique=True, null=True, blank=True, default="No Title")
    course_description = models.TextField(default='NO Descriptions')
    slug = models.SlugField(unique=True, blank=True)

    overview_title = models.CharField(max_length=500, null=True, blank=True, default='No Overview Title')
    overview_description = models.TextField(default='No Overview Descriptions')
    overview_image = models.ImageField(upload_to='course_app/overview_images/', default='')

    registration_period_start = models.DateField()
    registration_period_end = models.DateField()
    course_start = models.DateField()

    course_format = models.CharField(max_length=50)
    skills_level = models.CharField(max_length=50)
    duration_weeks = models.IntegerField()

    qa_frequency = models.CharField(max_length=100)
    feedback_type = models.CharField(max_length=100)
    lecture_type = models.CharField(max_length=100)
    assignment_details = models.TextField()

    prerequisites = models.TextField()
    materials = models.TextField()

    def save(self, *args, **kwargs):
        if not self.slug and self.course_name:
            self.slug = slugify(self.course_name)
        super().save(*args, **kwargs)


    def __str__(self):
        return f"{self.course_name} ({self.user.username})"