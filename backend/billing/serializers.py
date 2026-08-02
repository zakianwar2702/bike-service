from rest_framework import serializers
from .models import Bill


class BillSerializer(serializers.ModelSerializer):

    owner = serializers.CharField(
        source="appointment.owner.username",
        read_only=True
    )

    bike = serializers.CharField(
        source="appointment.bike.registration_number",
        read_only=True
    )

    bike_name = serializers.SerializerMethodField()

    service_type = serializers.CharField(
        source="appointment.service_type",
        read_only=True
    )

    appointment_date = serializers.DateField(
        source="appointment.appointment_date",
        read_only=True
    )

    parts_used = serializers.JSONField(
        required=False,
        source="appointment.parts_used",
        read_only=True
    )

    parts_used_input = serializers.JSONField(
        required=False,
        write_only=True
    )

    def get_bike_name(self, obj):
        if obj.appointment and obj.appointment.bike:
            return f"{obj.appointment.bike.brand} {obj.appointment.bike.model}".strip()
        return "Unknown Bike"

    class Meta:
        model = Bill
        fields = [
            "id",
            "appointment",
            "owner",
            "bike",
            "bike_name",
            "service_type",
            "appointment_date",
            "labour_charge",
            "spare_parts_charge",
            "discount",
            "total_amount",
            "created_at",
            "parts_used",
            "parts_used_input",
        ]

    def create(self, validated_data):
        parts_used = validated_data.pop("parts_used_input", None)

        bill = Bill.objects.create(**validated_data)

        # Save parts_used back to the appointment if provided
        if parts_used is not None and bill.appointment:
            bill.appointment.parts_used = parts_used
            bill.appointment.save(update_fields=["parts_used"])

        return bill

    def update(self, instance, validated_data):
        parts_used = validated_data.pop("parts_used_input", None)

        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        instance.save()

        if parts_used is not None and instance.appointment:
            instance.appointment.parts_used = parts_used
            instance.appointment.save(update_fields=["parts_used"])

        return instance
