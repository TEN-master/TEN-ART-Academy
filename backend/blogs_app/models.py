from django.db import models

# Create your models here.
from django.db import models
from django.contrib.auth.models import User
from django.utils.text import slugify
import re

class Hashtag(models.Model):
    name = models.CharField(max_length=50, unique=True)

    def __str__(self):
        return f"#{self.name}"

class Post(models.Model):
    # POST_TYPES = [
    #     ('article', 'standard'),
    #     ('photo', 'photo'),
    #     ('video', 'Video'),
    # ]

    CATEGORY_CHOICES = [
        ('vfx', 'VFX'),
        ('game', 'Game Art'),
        ('concept', 'Concept Art'),
    ]


    title = models.CharField(max_length=200)
    
    # slug = models.SlugField(unique=True, blank=True, max_length=50)
    
    
    # def save(self, *args, **kwargs):
    #     if not self.slug:
    #         base_slug = slugify(self.title)[:45] 
    #         slug = base_slug
    #         counter = 1
    #         while Post.objects.filter(slug=slug).exists():
    #             slug = f"{base_slug[:45 - len(str(counter)) - 1]}-{counter}"
    #             counter += 1
    #         self.slug = slug
    #     super().save(*args, **kwargs)



    description = models.TextField(blank=True)
    content = models.TextField(blank=True)
    image = models.ImageField(upload_to='blog_app/images/', blank=True, null=True)
    # video_file = models.FileField(upload_to='blog_app/videos/', blank=True, null=True)
    # video_url = models.URLField(blank=True, null=True)
    # author = models.ForeignKey(User, on_delete=models.SET_NULL, null=True)

    author = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True, related_name="blogs_posts")
    hashtags = models.ManyToManyField(Hashtag, blank=True, related_name="posts")

    content = models.TextField(blank=True)

    # type = models.CharField(max_length=20, choices=POST_TYPES, default='article')
    # type = models.CharField(max_length=20, choices=POST_TYPES)
    is_published = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)


    # def save(self, *args, **kwargs):
    #     if not self.slug:
    #         base_slug = slugify(self.title)
    #         slug = base_slug
    #         counter = 1
    #         while Post.objects.filter(slug=slug).exists():
    #             slug = f"{base_slug}-{counter}"
    #             counter += 1
    #         self.slug = slug
    #     super().save(*args, **kwargs)

    # def embed_video_url(self):
    #     if not self.video_url:
    #         return ""

    #     url = self.video_url.strip()

    #     if "watch?v=" in url:
    #         video_id = url.split("watch?v=")[-1].split("&")[0]
    #         return f"https://www.youtube.com/embed/{video_id}"
    #     elif "youtu.be/" in url:
    #         video_id = url.split("youtu.be/")[-1].split("?")[0]
    #         return f"https://www.youtube.com/embed/{video_id}"
    #     elif "youtube.com/embed/" in url:
    #         return url  
    #     else:
    #         return url  

# thumbnail part for youtube video 
  
    # @property
    # def youtube_thumbnail_url(self):
    #     if not self.video_url:
    #         return None
    #     url = self.video_url.strip()

    #     # Extract YouTube video ID
    #     patterns = [
    #         r'youtube\.com/watch\?v=([^&]+)',
    #         r'youtu\.be/([^?&]+)',
    #         r'youtube\.com/embed/([^?&]+)',
    #     ]

    #     for pattern in patterns:
    #         match = re.search(pattern, url)
    #         if match:
    #             video_id = match.group(1)
    #             # Return the YouTube thumbnail URL
    #             return f"https://img.youtube.com/vi/{video_id}/hqdefault.jpg"
        
    #     return None




    author = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, related_name="blogs_posts")
    category = models.CharField(max_length=20, choices=CATEGORY_CHOICES, default='concept') 
    # type = models.CharField(max_length=20, choices=POST_TYPES, default='article')
    is_published = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)



    def __str__(self):
        return self.title


class Comment(models.Model):
    # post = models.ForeignKey(Post, on_delete=models.CASCADE, related_name='comments')
    # name = models.CharField(max_length=100) foren
    # name = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True, related_name="blog_posts", max_length=100)
    # name =author
    # email = models.EmailField() x
    # author
    # body = models.TextField()
    # created_at = models.DateTimeField(auto_now_add=True)
    # approved = models.BooleanField(default=True) X

    post = models.ForeignKey(Post, related_name="comments", on_delete=models.CASCADE)
    
    author = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True, related_name="blogs_comments" )
    text = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Comment by {self.author} on {self.post.title}"

    # def __str__(self):
    #     return f"{self.name} on {self.post.title}"




class PostSection(models.Model):
    post = models.ForeignKey(Post, on_delete=models.CASCADE, related_name='sections')
    title = models.CharField(max_length=200, blank=True)
    content = models.TextField(blank=True)
    image = models.ImageField(upload_to='blog_app/section_images/', blank=True, null=True)
    # embed_url = models.URLField(blank=True, null=True, help_text="Optional video embed URL")
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['order']

    # def embed_video(self):
    #     if not self.embed_url:
    #         return ""

    #     url = self.embed_url.strip()

    #     if "watch?v=" in url:
    #         video_id = url.split("watch?v=")[-1].split("&")[0]
    #         return f"https://www.youtube.com/embed/{video_id}"
    #     elif "youtu.be/" in url:
    #         video_id = url.split("youtu.be/")[-1].split("?")[0]
    #         return f"https://www.youtube.com/embed/{video_id}"
    #     elif "youtube.com/embed/" in url:
    #         return url
    #     elif "vimeo.com/" in url:
    #         video_id = url.split("/")[-1]
    #         return f"https://player.vimeo.com/video/{video_id}"
    #     return url

    def __str__(self):
        return f"{self.post.title} - {self.title or 'Untitled Section'}"