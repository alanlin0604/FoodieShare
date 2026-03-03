from rest_framework import serializers
from django.contrib.auth import get_user_model
from .models import Group, GroupMember

User = get_user_model()


class GroupMemberSerializer(serializers.ModelSerializer):
    username = serializers.CharField(source='user.username', read_only=True)
    user_id = serializers.IntegerField(source='user.id', read_only=True)

    class Meta:
        model = GroupMember
        fields = ('user_id', 'username', 'joined_at')


class GroupListSerializer(serializers.ModelSerializer):
    created_by_username = serializers.CharField(source='created_by.username', read_only=True)
    member_count = serializers.IntegerField(source='members.count', read_only=True)

    class Meta:
        model = Group
        fields = ('id', 'name', 'group_code', 'created_by_username', 'member_count', 'created_at')


class GroupCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Group
        fields = ('id', 'name', 'group_code', 'created_at')
        read_only_fields = ('group_code', 'created_at')


class GroupDetailSerializer(serializers.ModelSerializer):
    created_by_username = serializers.CharField(source='created_by.username', read_only=True)
    members = GroupMemberSerializer(many=True, read_only=True)

    class Meta:
        model = Group
        fields = ('id', 'name', 'group_code', 'created_by_username', 'members', 'created_at')


class JoinGroupSerializer(serializers.Serializer):
    group_code = serializers.CharField(max_length=6)
