package com.example.skycast.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

@Service
public class WeatherProxyService {

    @Autowired
    private RestTemplate restTemplate;

    public String getWeather(Double lat, Double lon) {
        String url = String.format("https://api.open-meteo.com/v1/forecast?latitude=%s&longitude=%s&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,cloud_cover,surface_pressure,wind_speed_10m,wind_direction_10m,wind_gusts_10m&hourly=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation_probability,precipitation,weather_code,visibility,wind_speed_10m,uv_index,is_day&daily=weather_code,temperature_2m_max,temperature_2m_min,apparent_temperature_max,apparent_temperature_min,sunrise,sunset,uv_index_max,precipitation_sum,precipitation_probability_max,wind_speed_10m_max,wind_direction_10m_dominant,relative_humidity_2m_max&timezone=auto&forecast_days=7", lat, lon);
        return restTemplate.getForObject(url, String.class);
    }

    public String getAirQuality(Double lat, Double lon) {
        String url = String.format("https://air-quality-api.open-meteo.com/v1/air-quality?latitude=%s&longitude=%s&current=us_aqi,pm2_5,pm10,carbon_monoxide,nitrogen_dioxide,sulphur_dioxide,ozone&timezone=auto", lat, lon);
        return restTemplate.getForObject(url, String.class);
    }

    public String searchCity(String query) {
        String url = String.format("https://geocoding-api.open-meteo.com/v1/search?name=%s&count=5&language=en&format=json", query);
        return restTemplate.getForObject(url, String.class);
    }
    
    public String reverseGeocode(Double lat, Double lon) {
        String url = String.format("https://nominatim.openstreetmap.org/reverse?lat=%s&lon=%s&format=json&zoom=10&addressdetails=1", lat, lon);
        return restTemplate.getForObject(url, String.class);
    }
}
