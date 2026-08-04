from django.contrib import admin

# Register your models here.
from .models import Booking

@admin.register(Booking)
class BookingAdmin(admin.ModelAdmin):
    list_display = (
        "passenger_name",
        "flight",
        "seat_number",
        "payment_status",
        "booking_date",
    )

    search_fields = (
        "passenger_name",
        "email",
        "flight__flight_number",
    )
