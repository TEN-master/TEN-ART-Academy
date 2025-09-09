from rest_framework import serializers
from .models import Post, PostSection, Comment
from django.contrib.auth.models import User



class AuthorSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'first_name', 'last_name']


class PostSectionSerializer(serializers.ModelSerializer):
    embed_video = serializers.SerializerMethodField()

    class Meta:
        model = PostSection
        fields = ['id', 'title', 'content', 'image', 'embed_url', 'embed_video', 'order']

    def get_embed_video(self, obj):
        return obj.embed_video()


class CommentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Comment
        fields = ['id', 'post', 'name', 'email', 'body', 'created_at', 'approved']



class PostSerializer(serializers.ModelSerializer):
    author = AuthorSerializer()
    sections = PostSectionSerializer(many=True, read_only=True)
    comments = CommentSerializer(many=True, read_only=True)

    embed_video_url = serializers.SerializerMethodField()

    class Meta:
        model = Post
        fields = [
            'id', 'title', 'slug', 'description', 'image', 
            'video_file', 'video_url', 'embed_video_url',
            'author', 'category', 'type', 'is_published',
            'created_at', 'updated_at',
            'sections', 'comments'
        ]
        read_only_fields = ("id", "author", "created_at", "updated_at", "comments", "sections")

    def get_embed_video_url(self, obj):
        return obj.embed_video_url()



