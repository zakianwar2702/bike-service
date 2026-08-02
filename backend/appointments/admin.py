from django.contrib import admin
from .models import Appointment

@admin.register(Appointment)
class AppointmentAdmin(admin.ModelAdmin):
    list_display = (
        "bike",
        "owner",
        "appointment_date",
        "time_slot",
        "status",
        "assigned_staff",
    )