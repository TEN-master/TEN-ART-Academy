
from django.shortcuts import render, get_object_or_404
from django.views.generic import ListView, DetailView
from .models import Post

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

