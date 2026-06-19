package com.example.skycast.controller;

import com.example.skycast.entity.FavoriteCity;
import com.example.skycast.entity.SearchHistory;
import com.example.skycast.entity.User;
import com.example.skycast.entity.UserPreferences;
import com.example.skycast.service.UserService;
import lombok.Data;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "*")
public class UserController {

    @Autowired
    private UserService userService;

    // Hardcode for now, normally obtained via security context
    private final Long DEFAULT_USER_ID = 1L;

    @PostMapping("/init")
    public ResponseEntity<User> initDefaultUser() {
        return ResponseEntity.ok(userService.getOrCreateUser("default_user"));
    }

    @GetMapping("/preferences")
    public ResponseEntity<UserPreferences> getPreferences() {
        return ResponseEntity.ok(userService.getPreferences(DEFAULT_USER_ID));
    }

    @PostMapping("/preferences")
    public ResponseEntity<UserPreferences> updatePreferences(@RequestBody PreferenceRequest req) {
        return ResponseEntity.ok(userService.updatePreferences(DEFAULT_USER_ID, req.getTheme(), req.getTemperatureUnit()));
    }

    @GetMapping("/favorites")
    public ResponseEntity<List<FavoriteCity>> getFavorites() {
        return ResponseEntity.ok(userService.getFavorites(DEFAULT_USER_ID));
    }

    @PostMapping("/favorites")
    public ResponseEntity<FavoriteCity> addFavorite(@RequestBody FavoriteRequest req) {
        return ResponseEntity.ok(userService.addFavorite(DEFAULT_USER_ID, req.getName(), req.getLatitude(), req.getLongitude()));
    }

    @GetMapping("/history")
    public ResponseEntity<List<SearchHistory>> getSearchHistory() {
        return ResponseEntity.ok(userService.getSearchHistory(DEFAULT_USER_ID));
    }

    @PostMapping("/history")
    public ResponseEntity<SearchHistory> addSearchHistory(@RequestBody HistoryRequest req) {
        return ResponseEntity.ok(userService.addSearchHistory(DEFAULT_USER_ID, req.getQuery()));
    }
}

@Data
class PreferenceRequest {
    private String theme;
    private String temperatureUnit;
}

@Data
class FavoriteRequest {
    private String name;
    private Double latitude;
    private Double longitude;
}

@Data
class HistoryRequest {
    private String query;
}
