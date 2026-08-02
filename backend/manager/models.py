from django.db import models
from django.conf import settings


class ServiceRequest(models.Model):

    STATUS = (
        ("Pending", "Pending"),
        ("Accepted", "Accepted"),
        ("In Progress", "In Progress"),
        ("Completed", "Completed"),
        ("Rejected", "Rejected"),
    )

    customer = models.ForeignKey(
    settings.AUTH_USER_MODEL,
    on_delete=models.CASCADE
)

    bike_name = models.CharField(
        max_length=100
    )

    bike_number = models.CharField(
        max_length=50
    )

    service_type = models.CharField(
        max_length=100
    )

    description = models.TextField(
        blank=True
    )

    status = models.CharField(
        max_length=20,
        choices=STATUS,
        default="Pending"
    )

    created_at = models.DateTimeField(
        auto_now_add=True
    )


    def __str__(self):
        return self.bike_number