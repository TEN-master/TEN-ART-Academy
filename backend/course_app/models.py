from django.db import models
from django.utils.text import slugify
from auth_app.models import Register
from django.db.models.signals import pre_save
from django.dispatch import receiver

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

    def __str__(self):
        return f"{self.course_name} ({self.user.username})"


def generate_unique_slug(instance, new_slug=None):
    slug = new_slug or slugify(instance.course_name)
    Klass = instance.__class__
    num = 1
    while Klass.objects.filter(slug=slug).exclude(pk=instance.pk).exists():
        slug = f"{slugify(instance.course_name)}-{num}"
        num += 1
    return slug


@receiver(pre_save, sender=CourseDetails)
def update_slug_on_name_change(sender, instance, **kwargs):
    if instance.course_name:
        new_slug = slugify(instance.course_name)
        if instance.slug != new_slug:
            instance.slug = generate_unique_slug(instance, new_slug)


    def __str__(self):
        return f"{self.course_name} ({self.user.username})"