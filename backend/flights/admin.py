from django.contrib import admin
from .models import Flight

@admin.register(Flight)
class FlightAdmin(admin.ModelAdmin):
    list_display = (
        "airline",
        "flight_number",
        "source",
        "destination",
        "travel_date",      # <-- Add this
        "departure_time",
        "arrival_time",
        "price",
        "seats_available",
    )

    search_fields = (
        "airline",
        "flight_number",
        "source",
        "destination",
    )