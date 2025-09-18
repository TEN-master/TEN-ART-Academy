from rest_framework import serializers
from .models import CourseDetails
from django.utils import timezone

class CourseDetailsSerializer(serializers.ModelSerializer):
    class Meta:
        model = CourseDetails
        fields = '__all__'
        read_only_fields = ['user']

    def validate(self, data):
        today = timezone.now().date()

        start_date = data.get('registration_period_start', getattr(self.instance, 'registration_period_start', None))
        end_date = data.get('registration_period_end', getattr(self.instance, 'registration_period_end', None))
        course_start = data.get('course_start', getattr(self.instance, 'course_start', None))

        # Rule 1: registration_period_end must be after registration_period_start
        if start_date and end_date and end_date <= start_date:
            raise serializers.ValidationError({
                "registration_period_end": "Registration period end date must be after the start date."
            })

        # Rule 2: registration_period_end must be after today
        if end_date and end_date <= today:
            raise serializers.ValidationError({
                "registration_period_end": "Registration period end date must be in the future."
            })

        # Rule 3: course_start must be after registration_period_end
        if end_date and course_start and course_start < end_date:
            raise serializers.ValidationError({
                "course_start": "Course start date must be after the registration period end date."
            })

        return data