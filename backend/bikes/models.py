from django.db import models
from django.conf import settings


class Bike(models.Model):
    FUEL_CHOICES = [
        ("Petrol", "Petrol"),
        ("Electric", "Electric"),
        ("Diesel", "Diesel"),
        ("CNG", "CNG"),
    ]

    owner = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="bikes"
    )

    brand = models.CharField(max_length=100)
    model = models.CharField(max_length=100)
    registration_number = models.CharField(max_length=20, unique=True)
    chassis_number = models.CharField(max_length=50, unique=True)
    fuel_type = models.CharField(max_length=20, choices=FUEL_CHOICES)
    manufacturing_year = models.PositiveIntegerField()

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.brand} {self.model} ({self.registration_number})"