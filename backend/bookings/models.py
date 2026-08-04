from django.db import models
from flights.models import Flight

# Create your models here.



class Booking(models.Model):
    flight = models.ForeignKey(
        Flight,
        on_delete=models.CASCADE
    )

    passenger_name = models.CharField(max_length=100)
    email = models.EmailField()
    phone = models.CharField(max_length=15)

    seat_number = models.CharField(max_length=10)

    passengers = models.IntegerField(default=1)

    booking_date = models.DateTimeField(auto_now_add=True)

    payment_status = models.CharField(
        max_length=20,
        default="Pending"
    )

    def __str__(self):
        return f"{self.passenger_name} - {self.flight.flight_number}"
