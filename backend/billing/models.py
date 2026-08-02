from django.db import models
from appointments.models import Appointment


class Bill(models.Model):

    appointment = models.OneToOneField(
        Appointment,
        on_delete=models.CASCADE,
        related_name="bill"
    )

    labour_charge = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        default=0
    )

    spare_parts_charge = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        default=0
    )

    discount = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        default=0
    )

    total_amount = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        default=0
    )

    created_at = models.DateTimeField(auto_now_add=True)

    def save(self, *args, **kwargs):

        self.total_amount = (
            self.labour_charge +
            self.spare_parts_charge -
            self.discount
        )

        super().save(*args, **kwargs)

    def __str__(self):
        return f"Bill #{self.id}"