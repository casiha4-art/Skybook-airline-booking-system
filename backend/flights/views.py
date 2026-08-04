from rest_framework.decorators import api_view
from rest_framework.response import Response

from .models import Flight
from .serializers import FlightSerializer


@api_view(["GET"])
def flight_list(request):

    source = request.GET.get("source")
    destination = request.GET.get("destination")

    flights = Flight.objects.all()

    if source:
        flights = flights.filter(source__iexact=source)

    if destination:
        flights = flights.filter(destination__iexact=destination)

    serializer = FlightSerializer(flights, many=True)
    return Response(serializer.data)