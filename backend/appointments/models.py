from django.db import models
from django.conf import settings
from bikes.models import Bike


class Appointment(models.Model):

    STATUS_CHOICES = [
        ("PENDING", "Pending"),
        ("ASSIGNED", "Assigned"),
        ("IN_PROGRESS", "In Progress"),
        ("COMPLETED", "Completed"),
        ("CANCELLED", "Cancelled"),
    ]

    TIME_SLOT_CHOICES = [
        ("09:00 AM", "09:00 AM"),
        ("10:00 AM", "10:00 AM"),
        ("11:00 AM", "11:00 AM"),
        ("12:00 PM", "12:00 PM"),
        ("02:00 PM", "02:00 PM"),
        ("03:00 PM", "03:00 PM"),
        ("04:00 PM", "04:00 PM"),
        ("05:00 PM", "05:00 PM"),
    ]

    SERVICE_CHOICES = [
        ("General Service", "General Service"),
        ("Oil Change", "Oil Change"),
        ("Brake Service", "Brake Service"),
        ("Engine Repair", "Engine Repair"),
        ("Chain Service", "Chain Service"),
        ("Tyre Replacement", "Tyre Replacement"),
        ("Battery Check", "Battery Check"),
        ("Other", "Other"),
    ]

    owner = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="appointments"
    )

    bike = models.ForeignKey(
        Bike,
        on_delete=models.CASCADE,
        related_name="appointments"
    )

    assigned_staff = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="assigned_jobs"
    )

    appointment_date = models.DateField()

    time_slot = models.CharField(
        max_length=20,
        choices=TIME_SLOT_CHOICES
    )

    service_type = models.CharField(
        max_length=50,
        choices=SERVICE_CHOICES
    )

    problem_description = models.TextField(
        blank=True
    )

    remarks = models.TextField(
        blank=True
    )

    estimated_completion = models.DateTimeField(
        null=True,
        blank=True
    )

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default="PENDING"
    )

    parts_used = models.JSONField(
        default=list,
        blank=True
    )

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    def __str__(self):
        return f"{self.bike} - {self.appointment_date}"
