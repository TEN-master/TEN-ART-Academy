from rest_framework import serializers
from .models import Post, PostSection, Comment, Hashtag
from django.contrib.auth.models import User


class HashtagSerializer(serializers.ModelSerializer):
    class Meta:
        model = Hashtag
        fields = ["id", "name"]

class AuthorSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        # fields = ['id', 'username', 'first_name', 'last_name']
        fields = ['id', 'username']


class PostSectionSerializer(serializers.ModelSerializer):
    # embed_video = serializers.SerializerMethodField()
    hashtags = serializers.ListField(child=serializers.CharField(), write_only=True, required=False)
    hashtags_data = HashtagSerializer(source="hashtags", many=True, read_only=True)

    class Meta:
        model = PostSection
        # fields = ['id', 'title', 'content', 'image', 'embed_url', 'embed_video', 'order']
        fields = ['id', 'title', 'content', 'image', "author", "hashtags", "hashtags_data", 'content', 'order']

    def create(self, validated_data):
        hashtags = validated_data.pop("hashtags", [])
        blocks_data = validated_data.pop("content_blocks", [])
        post = Post.objects.create(**validated_data)

        for tag in hashtags:
            tag_obj, _ = Hashtag.objects.get_or_create(name=tag.lower())
            post.hashtags.add(tag_obj)

        for idx, block in enumerate(blocks_data):
            ContentBlock.objects.create(post=post, order=idx, **block)

        return post

    def get_embed_video(self, obj):
        return obj.embed_video()


class CommentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Comment
        # fields = ['id', 'post', 'name', 'author', 'text', 'created_at']
        fields = ['id', 'post', 'author', 'text', 'created_at']



class PostSerializer(serializers.ModelSerializer):
    author = AuthorSerializer()
    sections = PostSectionSerializer(many=True, read_only=True)
    comments = CommentSerializer(many=True, read_only=True)

    # embed_video_url = serializers.SerializerMethodField()
    hashtags = serializers.ListField(child=serializers.CharField(), write_only=True, required=False)
    hashtags_data = HashtagSerializer(source="hashtags", many=True, read_only=True)

    class Meta:
        model = Post
        # fields = [
        #     'id', 'title', 'slug', 'description', 'image', 
        #     'video_file', 'video_url', 'embed_video_url',
        #     'author', 'category', 'type', 'is_published',
        #     'created_at', 'updated_at',
        #     'sections', 'comments'
        # ]
        fields = [
            'id', 'title', 'description', 'image', 
            "hashtags", "hashtags_data",
            'author', 'category', 'content', 'is_published',
            'created_at', 'updated_at',
            'sections', 'comments'
        ]
        read_only_fields = ("id", "author", "created_at", "updated_at", "comments", "sections")

    def get_embed_video_url(self, obj):
        return obj.embed_video_url()