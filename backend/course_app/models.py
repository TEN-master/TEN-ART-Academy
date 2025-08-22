from django.db import models
from auth_app.models import Register

class CourseDetails(models.Model):
    # Category choices
    CONCEPT_ART = 'Concept Art'
    GAME_ART = 'Game Art'
    VFX = 'VFX'

    CATEGORY_CHOICES = (
        (CONCEPT_ART, 'Concept Art'),
        (GAME_ART, 'Game Art'),
        (VFX, 'VFX'),
    )

    # Type of category choices
    TYPE_OF_CATEGORY_CHOICES = {
        CONCEPT_ART: [
            ('Character Design', 'Character Design'),
            ('Drawing Foundation', 'Drawing Foundation'),
            ('Electives', 'Electives'),
            ('Environment Design', 'Environment Design'),
            ('Mentorship Courses', 'Mentorship Courses'),
            ('Storytelling', 'Storytelling'),
        ],
        GAME_ART: [
            ('Animation', 'Animation'),
            ('Character Arts', 'Character Arts'),
            ('Electives games', 'Electives games'),
            ('Environment Arts', 'Environment Arts'),
            ('Game Development', 'Game Development'),
        ],
        VFX: [
            ('Animation', 'Animation'),
            ('Compositing/Lighting', 'Compositing/Lighting'),
            ('Electives vfx', 'Electives vfx'),
            ('Houdini/FX', 'Houdini/FX'),
            ('Matte Painting', 'Matte Painting'),
            ('Rigging', 'Rigging'),
        ],
    }

    user = models.ForeignKey(Register, on_delete=models.CASCADE, related_name="courses")

    course_name = models.CharField(max_length=500, null=True, blank=True, default="No Title")
    course_description = models.TextField(default='NO Descriptions')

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

    # New fields
    category = models.CharField(
        max_length=50,
        choices=CATEGORY_CHOICES,
        default=CONCEPT_ART,
        blank=False,
        null=False
    )
    type_of_category = models.CharField(
        max_length=100,
        choices=TYPE_OF_CATEGORY_CHOICES,
        default='Character Design',
        blank=False,
        null=False
    )

    def __str__(self):
        return f"{self.course_name} ({self.user.username})"