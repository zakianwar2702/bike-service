from datetime import date

from django.db.models import Count

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import AllowAny

from users.models import User

from .models import Appointment
from .serializers import AppointmentSerializer


class ManagerDashboard(APIView):

    permission_classes = [AllowAny]

    def get(self, request):

        today = date.today()

        data = {
            "today_appointments":
                Appointment.objects.filter(
                    appointment_date=today
                ).count(),

            "pending":
                Appointment.objects.filter(
                    status="PENDING"
                ).count(),

            "assigned":
                Appointment.objects.filter(
                    status="ASSIGNED"
                ).count(),

            "in_progress":
                Appointment.objects.filter(
                    status="IN_PROGRESS"
                ).count(),

            "completed":
                Appointment.objects.filter(
                    status="COMPLETED"
                ).count(),

            "cancelled":
                Appointment.objects.filter(
                    status="CANCELLED"
                ).count(),
        }

        return Response(data)


class ManagerAppointmentList(APIView):

    permission_classes = [AllowAny]

    def get(self, request):

        appointments = Appointment.objects.select_related(
            "owner",
            "bike",
            "assigned_staff"
        ).order_by(
            "appointment_date",
            "time_slot"
        )

        serializer = AppointmentSerializer(
            appointments,
            many=True
        )

        return Response(serializer.data)


class StaffList(APIView):

    permission_classes = [AllowAny]

    def get(self, request):

        staff = User.objects.filter(
            role="STAFF"
        ).values(
            "id",
            "username",
            "first_name",
            "last_name"
        )

        return Response(staff)


class AssignStaff(APIView):

    permission_classes = [AllowAny]

    def put(self, request, pk):

        try:

            appointment = Appointment.objects.get(pk=pk)

        except Appointment.DoesNotExist:

            return Response(
                {
                    "error": "Appointment not found"
                },
                status=status.HTTP_404_NOT_FOUND
            )

        staff_id = request.data.get("staff_id")

        if not staff_id:

            return Response(
                {
                    "error": "staff_id is required"
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        try:

            staff = User.objects.get(
                id=staff_id,
                role="STAFF"
            )

        except User.DoesNotExist:

            return Response(
                {
                    "error": "Invalid Staff"
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        appointment.assigned_staff = staff
        appointment.status = "ASSIGNED"

        appointment.save()

        serializer = AppointmentSerializer(
            appointment
        )

        return Response(serializer.data)


class ManagerStatistics(APIView):

    permission_classes = [AllowAny]

    def get(self, request):

        services = Appointment.objects.values(
            "service_type"
        ).annotate(
            total=Count("id")
        )

        return Response(
            {
                "services": services
            }
        )