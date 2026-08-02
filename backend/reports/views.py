from datetime import date
from calendar import month_name

from django.db.models import Count, Sum

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import AllowAny

from appointments.models import Appointment
from billing.models import Bill
from bikes.models import Bike
from users.models import User


class ReportsDashboard(APIView):

    permission_classes = [AllowAny]

    def get(self, request):

        today = date.today()

        total_services = Appointment.objects.count()

        pending = Appointment.objects.filter(
            status="PENDING"
        ).count()

        assigned = Appointment.objects.filter(
            status="ASSIGNED"
        ).count()

        in_progress = Appointment.objects.filter(
            status="IN_PROGRESS"
        ).count()

        completed = Appointment.objects.filter(
            status="COMPLETED"
        ).count()

        cancelled = Appointment.objects.filter(
            status="CANCELLED"
        ).count()

        total_revenue = Bill.objects.aggregate(
            total=Sum("total_amount")
        )["total"] or 0

        bikes = Bike.objects.count()

        owners = User.objects.filter(
            role="OWNER"
        ).count()

        staff = User.objects.filter(
            role="STAFF"
        ).count()

        service_types = Appointment.objects.values(
            "service_type"
        ).annotate(
            total=Count("id")
        ).order_by("-total")

        monthly = []

        for month in range(1, 13):

            monthly.append({

                "month": month_name[month],

                "services": Appointment.objects.filter(
                    appointment_date__year=today.year,
                    appointment_date__month=month
                ).count()

            })

        return Response({

            "summary": {

                "total_services": total_services,

                "pending": pending,

                "assigned": assigned,

                "in_progress": in_progress,

                "completed": completed,

                "cancelled": cancelled,

                "total_revenue": total_revenue,

                "bikes": bikes,

                "owners": owners,

                "staff": staff

            },

            "service_types": service_types,

            "monthly": monthly

        })