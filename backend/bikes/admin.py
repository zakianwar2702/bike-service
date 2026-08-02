from django.contrib import admin
from .models import Bike


@admin.register(Bike)
class BikeAdmin(admin.ModelAdmin):
    list_display = (
        "brand",
        "model",
        "registration_number",
        "owner",
        "fuel_type",
        "manufacturing_year",
    )

    search_fields = (
        "brand",
        "model",
        "registration_number",
        "owner__username",
    )

    list_filter = (
        "fuel_type",
        "manufacturing_year",
    )