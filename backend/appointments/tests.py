from django.test import TestCase

from bikes.models import Bike
from users.models import User
from appointments.serializers import AppointmentSerializer


class AppointmentSerializerTests(TestCase):
    def test_serializer_accepts_bike_and_creates_valid_data(self):
        owner = User.objects.create_user(
            username="owner1",
            email="owner1@example.com",
            password="pass123",
            role="OWNER",
        )

        bike = Bike.objects.create(
            owner=owner,
            brand="Honda",
            model="CBR 250R",
            registration_number="ABC123",
            chassis_number="CH12345",
            fuel_type="Petrol",
            manufacturing_year=2023,
        )

        payload = {
            "bike": bike.id,
            "appointment_date": "2026-08-10",
            "time_slot": "10:00 AM",
            "service_type": "General Service",
            "problem_description": "Brake adjustment",
        }

        serializer = AppointmentSerializer(data=payload)

        self.assertTrue(serializer.is_valid(), serializer.errors)
        self.assertEqual(serializer.validated_data["bike"].id, bike.id)
