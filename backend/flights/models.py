from django.db import models

# Create your models here.

class Flight(models.Model):
    airline = models.CharField(max_length=100)
    flight_number = models.CharField(max_length=20)
    source = models.CharField(max_length=100)
    destination = models.CharField(max_length=100)

    departure_time = models.TimeField()
    arrival_time = models.TimeField()

    duration = models.CharField(max_length=50)

    travel_date = models.DateField()

    price = models.DecimalField(max_digits=10, decimal_places=2)

    seats_available = models.IntegerField(default=60)

    def __str__(self):
        return f"{self.airline} ({self.flight_number})"
