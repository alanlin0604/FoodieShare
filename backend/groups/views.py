from rest_framework import generics, status
from rest_framework.response import Response
from rest_framework.views import APIView
from django.shortcuts import get_object_or_404

from .models import Group, GroupMember
from .serializers import (
    GroupListSerializer,
    GroupCreateSerializer,
    GroupDetailSerializer,
    JoinGroupSerializer,
)
from foods.serializers import FoodItemSerializer
from foods.models import FoodItem


class GroupListCreateView(generics.ListCreateAPIView):
    """List groups the user belongs to, or create a new group."""

    def get_serializer_class(self):
        if self.request.method == 'POST':
            return GroupCreateSerializer
        return GroupListSerializer

    def get_queryset(self):
        return Group.objects.filter(
            members__user=self.request.user
        ).distinct()

    def perform_create(self, serializer):
        group = serializer.save(created_by=self.request.user)
        GroupMember.objects.create(user=self.request.user, group=group)


class GroupDetailView(generics.RetrieveAPIView):
    """Retrieve group details including member list."""
    serializer_class = GroupDetailSerializer

    def get_queryset(self):
        return Group.objects.filter(members__user=self.request.user)


class JoinGroupView(APIView):
    """Join a group by group_code."""

    def post(self, request):
        serializer = JoinGroupSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        group = get_object_or_404(Group, group_code=serializer.validated_data['group_code'])
        _, created = GroupMember.objects.get_or_create(user=request.user, group=group)

        if not created:
            return Response(
                {'detail': '你已經是此群組的成員了。'},
                status=status.HTTP_400_BAD_REQUEST,
            )

        return Response(
            GroupDetailSerializer(group).data,
            status=status.HTTP_201_CREATED,
        )


class MemberFoodsView(generics.ListAPIView):
    """View a group member's public food items."""
    serializer_class = FoodItemSerializer

    def get_queryset(self):
        group_id = self.kwargs['group_id']
        user_id = self.kwargs['user_id']

        # Verify requesting user is a member of this group
        group = get_object_or_404(Group, pk=group_id)
        if not group.members.filter(user=self.request.user).exists():
            return FoodItem.objects.none()

        # Verify target user is also a member
        if not group.members.filter(user_id=user_id).exists():
            return FoodItem.objects.none()

        return FoodItem.objects.filter(user_id=user_id, is_public=True)
