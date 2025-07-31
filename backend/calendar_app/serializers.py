from rest_framework import serializers
from .models import Term

class TermSerializer(serializers.ModelSerializer):
    registration_status = serializers.CharField(read_only=True)
    is_registration_open = serializers.BooleanField(read_only=True)  # Optional but useful

    class Meta:
        model = Term
        fields = '__all__' 

