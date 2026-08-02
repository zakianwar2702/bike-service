from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import AllowAny

from .models import Appointment
from .serializers import AppointmentSerializer


class StaffAssignedAppointments(APIView):

    permission_classes = [AllowAny]

    def get(self, request):
        username = request.query_params.get("username") or request.data.get("username")

        if not username:
            return Response(
                {"detail": "Username is required."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        appointments = Appointment.objects.filter(
            assigned_staff__username=username,
            assigned_staff__isnull=False,
        ).order_by(
            "appointment_date",
            "time_slot"
        )

        serializer = AppointmentSerializer(
            appointments,
            many=True
        )

        return Response(serializer.data)


class StartService(APIView):

    permission_classes = [AllowAny]

    def put(self, request, pk):

        try:
            appointment = Appointment.objects.get(pk=pk)

        except Appointment.DoesNotExist:

            return Response(
                {"error": "Appointment not found"},
                status=status.HTTP_404_NOT_FOUND
            )

        appointment.status = "IN_PROGRESS"
        appointment.save()

        return Response(
            AppointmentSerializer(appointment).data
        )


class CompleteService(APIView):

    permission_classes = [AllowAny]

    def put(self, request, pk):

        try:
            appointment = Appointment.objects.get(pk=pk)

        except Appointment.DoesNotExist:

            return Response(
                {"error": "Appointment not found"},
                status=status.HTTP_404_NOT_FOUND
            )

        appointment.status = "COMPLETED"
        appointment.save()

        return Response(
            AppointmentSerializer(appointment).data
        )


class UpdateParts(APIView):

    permission_classes = [AllowAny]

    def put(self, request, pk):

        try:
            appointment = Appointment.objects.get(pk=pk)

        except Appointment.DoesNotExist:

            return Response(
                {"error": "Appointment not found"},
                status=status.HTTP_404_NOT_FOUND
            )

        parts_used = request.data.get("parts_used", [])
        appointment.parts_used = parts_used
        appointment.save()

        return Response(
            AppointmentSerializer(appointment).data
        )
