from rest_framework import serializers
from .models import CourseDetails

class CourseDetailsSerializer(serializers.ModelSerializer):
    class Meta:
        model = CourseDetails
        fields = '__all__'
        read_only_fields = ['slug', 'user']