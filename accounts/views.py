from rest_framework import viewsets, permissions
from .serializers import UserProfileSerializer


class IsSelf(permissions.BasePermission):
    def has_object_permission(self, request, view, obj):
        return obj == request.user


class ProfileViewSet(viewsets.ModelViewSet):
    serializer_class = UserProfileSerializer
    permission_classes = [permissions.IsAuthenticated, IsSelf]

    def get_queryset(self):
        return type(self.request.user).objects.filter(id=self.request.user.id)

    def get_object(self):
        return self.request.user
