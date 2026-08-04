from django.db import models

# Create your models here
from bookings.models import Booking

class Payment(models.Model):
    booking = models.ForeignKey(
        Booking,
        on_delete=models.CASCADE
    )
    amount = models.DecimalField(max_digits=10, decimal_places=2)
    payment_method = models.CharField(max_length=50)
    payment_status = models.CharField(max_length=20, default="Paid")
    payment_date = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.booking.id} - {self.payment_status}"
