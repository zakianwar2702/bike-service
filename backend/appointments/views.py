from django.contrib.auth import get_user_model
from rest_framework import generics
from rest_framework.permissions import AllowAny

from .models import Appointment
from .serializers import AppointmentSerializer

User = get_user_model()


class AppointmentListCreateView(generics.ListCreateAPIView):

    serializer_class = AppointmentSerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        return Appointment.objects.all().order_by("-id")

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


class AppointmentDetailView(generics.RetrieveUpdateDestroyAPIView):

    queryset = Appointment.objects.all()
    serializer_class = AppointmentSerializer
    permission_classes = [AllowAny]