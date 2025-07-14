from rest_framework import serializers
from .models import CourseDetails

class CourseDetailsSerializer(serializers.ModelSerializer):
    class Meta:
        model = CourseDetails
        fields = [
            'id',
            'course_name',
            'registration_period_start',
            'registration_period_end', 
            'course_start',
            'course_format',
            'skills_level',
            'duration_weeks',
            'qa_frequency',
            'feedback_type',
            'lecture_type',
            'assignment_details',
            'prerequisites',
            'materials'
        ] 