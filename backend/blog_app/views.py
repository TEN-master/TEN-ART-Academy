
from django.shortcuts import render, get_object_or_404
from django.views.generic import ListView, DetailView
from .models import Post

from rest_framework import generics, permissions
from .serializers import PostSerializer
from rest_framework import viewsets






class PostViewSet(viewsets.ModelViewSet):
    queryset = Post.objects.all()
    serializer_class = PostSerializer

    def perform_create(self, serializer):
        serializer.save(author=self.request.user)



# Create Post
class PostCreateAPIView(generics.CreateAPIView):
    queryset = Post.objects.all()
    serializer_class = PostSerializer
    # permission_classes = [permissions.IsAuthenticated]  # only logged in users can create
    permission_classes = [permissions.AllowAny]


    def perform_create(self, serializer):
        # serializer.save(author=self.request.user)  # auto-assign current user as author
        # serializer.save(author=None)
        # ✅ if user is logged in, use self.request.user
        # if not logged in, set author=None or default
        if self.request.user.is_authenticated:
            serializer.save(author=self.request.user)
        else:
            serializer.save(author=None)  # or assign a default user


# Update Post
# class PostUpdateAPIView(generics.UpdateAPIView):
class PostUpdateAPIView(generics.RetrieveUpdateAPIView):
    queryset = Post.objects.all()
    serializer_class = PostSerializer
    lookup_field = "id"
    permission_classes = [permissions.IsAuthenticated]
    # permission_classes = [permissions.AllowAny]

    def perform_update(self, serializer):
        serializer.save(author=self.request.user)  # keep author as current user


# HTML view for browser
def post_list_html_view(request):
    posts = Post.objects.filter(is_published=True).order_by('-created_at')
    category = request.GET.get('category')
    if category:
        posts = posts.filter(category=category)
    return render(request, 'blog_app/post_list.html', {'posts': posts})

def post_detail_html_view(request, id):
    post = get_object_or_404(Post, id=id)
    return render(request, 'blog_app/post_detail.html', {'post': post})

