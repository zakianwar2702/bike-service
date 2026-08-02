from rest_framework import serializers
from appointments.models import Appointment
from bikes.models import Bike


class AppointmentSerializer(serializers.ModelSerializer):
    bike = serializers.PrimaryKeyRelatedField(queryset=Bike.objects.all(), required=False)

    owner_name = serializers.CharField(
        source="owner.username",
        read_only=True
    )

    bike_name = serializers.SerializerMethodField()

    bike_number = serializers.CharField(
        source="bike.registration_number",
        read_only=True
    )

    assigned_staff_name = serializers.SerializerMethodField()
    assigned_staff_id = serializers.IntegerField(source="assigned_staff.id", read_only=True, allow_null=True)

    def get_bike_name(self, obj):
        if obj.bike:
            return f"{obj.bike.brand} {obj.bike.model}".strip()
        return "Unknown Bike"

    def get_assigned_staff_name(self, obj):
        if obj.assigned_staff:
            return f"{obj.assigned_staff.first_name} {obj.assigned_staff.last_name}".strip() or obj.assigned_staff.username
        return "Unassigned"

    class Meta:
        model = Appointment
        fields = [
            "id",
            "owner_name",
            "bike",
            "bike_name",
            "bike_number",
            "assigned_staff_id",
            "assigned_staff_name",
            "service_type",
            "problem_description",
            "appointment_date",
            "time_slot",
            "status",
            "parts_used",
        ]
