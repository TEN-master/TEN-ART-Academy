from django.shortcuts import render
from rest_framework import viewsets, status
from rest_framework.response import Response
from rest_framework.decorators import action
from django.shortcuts import get_object_or_404
from django.utils import timezone
from .models import CourseDetails
from .serializers import CourseDetailsSerializer

# Create your views here.

class CourseDetailsViewSet(viewsets.ModelViewSet):
    """
    API endpoint for CourseDetails model.
    Provides CRUD operations for course registration details.
    """
    queryset = CourseDetails.objects.all()
    serializer_class = CourseDetailsSerializer

    @action(detail=False, methods=['get'])
    def active_courses(self, request):
        """
        Get all active courses (where registration period hasn't ended)
        """
        today = timezone.now().date()
        active_courses = CourseDetails.objects.filter(
            registration_period_end__gte=today
        )
        serializer = self.get_serializer(active_courses, many=True)
        return Response(serializer.data)

    @action(detail=False, methods=['get'])
    def upcoming_courses(self, request):
        """
        Get courses that haven't started yet
        """
        today = timezone.now().date()
        upcoming_courses = CourseDetails.objects.filter(
            course_start__gt=today
        )
        serializer = self.get_serializer(upcoming_courses, many=True)
        return Response(serializer.data)

    @action(detail=False, methods=['get'])
    def by_skill_level(self, request):
        """
        Get courses filtered by skill level
        """
        skill_level = request.query_params.get('level', None)
        if skill_level:
            courses = CourseDetails.objects.filter(skills_level__iexact=skill_level)
        else:
            courses = CourseDetails.objects.all()
        serializer = self.get_serializer(courses, many=True)
        return Response(serializer.data)

    @action(detail=True, methods=['get'])
    def course_info(self, request, pk=None):
        """
        Get detailed information about a specific course
        """
        course = get_object_or_404(CourseDetails, pk=pk)
        serializer = self.get_serializer(course)
        return Response(serializer.data)

    def create(self, request, *args, **kwargs):
        """
        Create a new course with validation
        """
        serializer = self.get_serializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
