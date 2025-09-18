from rest_framework import generics
from rest_framework.exceptions import NotFound, ValidationError
from .models import CourseDetails
from .serializers import CourseDetailsSerializer
from auth_app.models import Register

# Helper function to convert a slug to a string with spaces
def slug_to_string(slug):
    return slug.replace('-', ' ')

class CourseDetailView(generics.ListAPIView):
    serializer_class = CourseDetailsSerializer

    def get_queryset(self):
        queryset = CourseDetails.objects.all()
        course_format = self.request.query_params.get('course_format')
        if course_format:
            queryset = queryset.filter(course_format__iexact=course_format)
        return queryset
    
# Public Course Detail View
class PublicCourseDetailView(generics.RetrieveAPIView):
    queryset = CourseDetails.objects.all()
    serializer_class = CourseDetailsSerializer
    lookup_field = 'pk'

    def get_object(self):
        # Retrieve the single object based on PK
        obj = super().get_object()

        # Check if category and type_of_category slugs are present in the URL
        category_slug = self.kwargs.get('category_slug')
        type_slug = self.kwargs.get('type_slug')
        
        # If slugs are provided, validate them against the object's data
        if category_slug and type_slug:
            category_name = slug_to_string(category_slug)
            type_name = slug_to_string(type_slug)
            
            if obj.category.lower() != category_name.lower() or obj.type_of_category.lower() != type_name.lower():
                raise NotFound(
                    "The requested article does not match the provided category and type of category."
                )

        return obj

# view to list courses by category
class FilteredCourseListView(generics.ListAPIView):
    serializer_class = CourseDetailsSerializer

    def get_queryset(self):
        category_slug = self.kwargs['category_slug']
        category_name = slug_to_string(category_slug)
        return CourseDetails.objects.filter(category__iexact=category_name)

# view to list courses by category and type
class FilteredCategoryAndTypeView(generics.ListAPIView):
    serializer_class = CourseDetailsSerializer

    def get_queryset(self):
        category_slug = self.kwargs['category_slug']
        type_slug = self.kwargs['type_slug']
        category_name = slug_to_string(category_slug)
        type_name = slug_to_string(type_slug)
        return CourseDetails.objects.filter(category__iexact=category_name, type_of_category__iexact=type_name)

# ---------- USER COURSE LIST + CREATE ----------
class UserCourseListCreateView(generics.ListCreateAPIView):
    serializer_class = CourseDetailsSerializer

    def get_user(self):
        user_id = self.kwargs['user_id']
        try:
            return Register.objects.get(pk=user_id)
        except Register.DoesNotExist:
            raise NotFound({"detail": "Invalid user"})

    def get_queryset(self):
        return CourseDetails.objects.filter(user=self.get_user())

    def perform_create(self, serializer):
        serializer.save(user=self.get_user())

# ---------- USER COURSE DETAIL ----------
class UserCourseDetailView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = CourseDetailsSerializer
    lookup_field = 'pk'

    def get_user(self):
        user_id = self.kwargs['user_id']
        try:
            return Register.objects.get(pk=user_id)
        except Register.DoesNotExist:
            raise NotFound({"detail": "Invalid user"})

    def get_queryset(self):
        return CourseDetails.objects.filter(user=self.get_user())

    def perform_update(self, serializer):
        serializer.save(user=self.get_user())