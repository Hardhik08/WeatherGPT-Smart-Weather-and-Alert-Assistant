"""Weather API blueprint."""

from __future__ import annotations

from flask import Blueprint, request

from app.services.weather_service import (
    get_current_weather,
    get_daily_forecast,
    get_hourly_forecast,
    get_point_weather,
)
from app.utils.response import success_response
from app.utils.validators import parse_int_param, validate_coordinates

weather_bp = Blueprint("weather", __name__, url_prefix="/api/weather")


@weather_bp.get("/current")
def current_weather():
    lat, lon = validate_coordinates(request.args.get("lat"), request.args.get("lon"))
    data = get_current_weather(lat, lon)
    return success_response(data=data)


@weather_bp.get("/forecast")
def daily_forecast():
    lat, lon = validate_coordinates(request.args.get("lat"), request.args.get("lon"))
    days = parse_int_param(
        request.args.get("days"), "days", default=7, min_value=1, max_value=16
    )
    data = get_daily_forecast(lat, lon, days=days)
    return success_response(data=data)


@weather_bp.get("/hourly")
def hourly_forecast():
    lat, lon = validate_coordinates(request.args.get("lat"), request.args.get("lon"))
    hours = parse_int_param(
        request.args.get("hours"), "hours", default=24, min_value=1, max_value=384
    )
    data = get_hourly_forecast(lat, lon, hours=hours)
    return success_response(data=data)


@weather_bp.get("/point")
def point_weather():
    lat, lon = validate_coordinates(request.args.get("lat"), request.args.get("lon"))
    data = get_point_weather(lat, lon)
    return success_response(data=data)
