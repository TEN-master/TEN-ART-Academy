from django.db import models

# Create your models here.

# CourseDetails model for storing course registration details
class CourseDetails(models.Model):
    course_name = models.CharField(max_length=200, unique=True, null=True, blank=True)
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

    def __str__(self):
        return f"{self.course_name} - {self.skills_level} ({self.course_start})"
