from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from .serializers import registerSerializer
from django.contrib.auth.hashers import check_password
from .models import Register
from .serializers import LoginSerializer, UserSerializer
from rest_framework.generics import ListAPIView


@api_view(['POST'])
def register_user(request):
    serializer = registerSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response("User registered successfully.", status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['POST'])
def login_user(request):
    serializer = LoginSerializer(data=request.data)
    if serializer.is_valid():
        user_input = serializer.validated_data['user_input']
        password = serializer.validated_data['password']

        try:
            user = Register.objects.get(username=user_input)
        except Register.DoesNotExist:
            try:
                user = Register.objects.get(email=user_input)
            except Register.DoesNotExist:
                return Response("Invalid username/email", status=status.HTTP_404_NOT_FOUND)

        if check_password(password, user.password):
            return Response({
                "message": "Login successful",
                "username": user.username,
                "author": user.author
            }, status=status.HTTP_200_OK)
        else:
            return Response({"error": "Incorrect password"}, status=status.HTTP_401_UNAUTHORIZED)

    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class UserView(ListAPIView):
    queryset = Register.objects.all()
    serializer_class = UserSerializer