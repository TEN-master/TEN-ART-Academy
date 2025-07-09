from django.views.generic import ListView, DetailView, CreateView
from django.urls import reverse_lazy
from .models import Post
# from .forms import PostForm




class PostListView(ListView):
    model = Post
    template_name = "blog_app/post_list.html"
    context_object_name = "posts"
    queryset = Post.objects.filter(is_published=True).order_by('-created_at')


class PostDetailView(DetailView):
    model = Post
    template_name = "blog_app/post_detail.html"
    context_object_name = "post"

