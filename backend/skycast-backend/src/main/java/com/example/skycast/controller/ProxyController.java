package com.example.skycast.controller;

import com.example.skycast.service.WeatherProxyService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.CrossOrigin;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class ProxyController {

    @Autowired
    private WeatherProxyService proxyService;

    @GetMapping("/weather")
    public ResponseEntity<String> getWeather(@RequestParam Double latitude, @RequestParam Double longitude) {
        return ResponseEntity.ok(proxyService.getWeather(latitude, longitude));
    }

    @GetMapping("/air-quality")
    public ResponseEntity<String> getAirQuality(@RequestParam Double latitude, @RequestParam Double longitude) {
        return ResponseEntity.ok(proxyService.getAirQuality(latitude, longitude));
    }

    @GetMapping("/search")
    public ResponseEntity<String> searchCity(@RequestParam String name) {
        return ResponseEntity.ok(proxyService.searchCity(name));
    }
    
    @GetMapping("/reverse-geocode")
    public ResponseEntity<String> reverseGeocode(@RequestParam Double lat, @RequestParam Double lon) {
        return ResponseEntity.ok(proxyService.reverseGeocode(lat, lon));
    }
}
