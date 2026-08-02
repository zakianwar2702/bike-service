from django.contrib.auth import get_user_model
from rest_framework import generics
from rest_framework.permissions import AllowAny

from .models import Bike
from .serializers import BikeSerializer

User = get_user_model()


class BikeListCreateView(generics.ListCreateAPIView):
    queryset = Bike.objects.all()
    serializer_class = BikeSerializer
    permission_classes = [AllowAny]

    def perform_create(self, serializer):
        owner = User.objects.order_by("id").first()
        if owner is None:
            owner = User.objects.create_user(
                username="system_owner",
                email="system@example.com",
                password="systempass123",
                role="OWNER",
            )
        serializer.save(owner=owner)


class BikeDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Bike.objects.all()
    serializer_class = BikeSerializer
    permission_classes = [AllowAny]