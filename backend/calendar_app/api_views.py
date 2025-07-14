from rest_framework import generics
from .models import Term
from .serializers import TermSerializer

class TermListAPIView(generics.ListAPIView):
    queryset = Term.objects.all().order_by('registration_start')
    serializer_class = TermSerializer

class TermDetailAPIView(generics.RetrieveAPIView):
    queryset = Term.objects.all()
    serializer_class = TermSerializer
    lookup_field = 'pk'



