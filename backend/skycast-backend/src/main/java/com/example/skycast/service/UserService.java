package com.example.skycast.service;

import com.example.skycast.entity.FavoriteCity;
import com.example.skycast.entity.SearchHistory;
import com.example.skycast.entity.User;
import com.example.skycast.entity.UserPreferences;
import com.example.skycast.repository.FavoriteCityRepository;
import com.example.skycast.repository.SearchHistoryRepository;
import com.example.skycast.repository.UserPreferencesRepository;
import com.example.skycast.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private UserPreferencesRepository preferencesRepository;

    @Autowired
    private FavoriteCityRepository favoriteCityRepository;

    @Autowired
    private SearchHistoryRepository searchHistoryRepository;

    public User getOrCreateUser(String username) {
        return userRepository.findByUsername(username).orElseGet(() -> {
            User newUser = new User();
            newUser.setUsername(username);
            newUser = userRepository.save(newUser);
            
            UserPreferences defaultPrefs = new UserPreferences();
            defaultPrefs.setUser(newUser);
            preferencesRepository.save(defaultPrefs);
            
            return newUser;
        });
    }

    public UserPreferences getPreferences(Long userId) {
        return preferencesRepository.findById(userId).orElseThrow();
    }

    @Transactional
    public UserPreferences updatePreferences(Long userId, String theme, String tempUnit) {
        UserPreferences prefs = getPreferences(userId);
        prefs.setTheme(theme);
        prefs.setTemperatureUnit(tempUnit);
        return preferencesRepository.save(prefs);
    }

    public List<FavoriteCity> getFavorites(Long userId) {
        return favoriteCityRepository.findByUserIdOrderByAddedAtDesc(userId);
    }

    public FavoriteCity addFavorite(Long userId, String name, Double lat, Double lon) {
        User user = userRepository.findById(userId).orElseThrow();
        FavoriteCity city = new FavoriteCity();
        city.setUser(user);
        city.setName(name);
        city.setLatitude(lat);
        city.setLongitude(lon);
        return favoriteCityRepository.save(city);
    }

    public List<SearchHistory> getSearchHistory(Long userId) {
        return searchHistoryRepository.findByUserIdOrderBySearchedAtDesc(userId);
    }

    public SearchHistory addSearchHistory(Long userId, String query) {
        User user = userRepository.findById(userId).orElseThrow();
        SearchHistory history = new SearchHistory();
        history.setUser(user);
        history.setQuery(query);
        return searchHistoryRepository.save(history);
    }
}
