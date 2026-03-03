from django.urls import path
from .views import GroupListCreateView, GroupDetailView, JoinGroupView, MemberFoodsView

urlpatterns = [
    path('', GroupListCreateView.as_view(), name='group-list-create'),
    path('join/', JoinGroupView.as_view(), name='group-join'),
    path('<int:pk>/', GroupDetailView.as_view(), name='group-detail'),
    path('<int:group_id>/members/<int:user_id>/foods/', MemberFoodsView.as_view(), name='member-foods'),
]
