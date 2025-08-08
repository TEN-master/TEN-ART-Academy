from rest_framework import generics
from rest_framework.exceptions import NotFound
from .models import CourseDetails
from .serializers import CourseDetailsSerializer
from auth_app.models import Register

# ---------- PUBLIC COURSE VIEW ----------
class courseDetailView(generics.ListAPIView):
    queryset = CourseDetails.objects.all()
    serializer_class = CourseDetailsSerializer

# ---------- PUBLIC COURSE VIEW BY ID ----------
class PublicCourseDetailView(generics.RetrieveAPIView):
    queryset = CourseDetails.objects.all()
    serializer_class = CourseDetailsSerializer
    lookup_field = 'slug'


# ---------- USER COURSE LIST + CREATE ----------
class UserCourseListCreateView(generics.ListCreateAPIView):
    serializer_class = CourseDetailsSerializer

    def get_user(self):
        username = self.kwargs['username']
        try:
            return Register.objects.get(username=username)
        except Register.DoesNotExist:
            raise NotFound({"detail": "Invalid user"})

    def get_queryset(self):
        user = self.get_user()
        return CourseDetails.objects.filter(user=user)

    def perform_create(self, serializer):
        user = self.get_user()
        serializer.save(user=user)


# ---------- USER COURSE DETAIL (Retrieve, Update, Delete) ----------
class UserCourseDetailView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = CourseDetailsSerializer
    lookup_field = 'slug'

    def get_user(self):
        username = self.kwargs['username']
        try:
            return Register.objects.get(username=username)
        except Register.DoesNotExist:
            raise NotFound({"detail": "Invalid user"})

    def get_queryset(self):
        user = self.get_user()
        return CourseDetails.objects.filter(user=user)

    def perform_update(self, serializer):
        user = self.get_user()
        serializer.save(user=user)


