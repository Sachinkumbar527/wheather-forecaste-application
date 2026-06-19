package com.example.skycast.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "user_preferences")
@Data
public class UserPreferences {
    
    @Id
    private Long userId; // The ID is the same as the user's ID
    
    @OneToOne
    @MapsId
    @JoinColumn(name = "user_id")
    private User user;
    
    @Column(nullable = false)
    private String theme = "dark"; // dark or light
    
    @Column(nullable = false)
    private String temperatureUnit = "celsius"; // celsius or fahrenheit
}
