
package com.driveeasy.controller;

import com.driveeasy.entity.Car;
import com.driveeasy.entity.Booking;
import com.driveeasy.service.CarService;
import com.driveeasy.service.BookingService;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "*")
public class AdminController {

    private final CarService carService;
    private final BookingService bookingService;

    public AdminController(CarService carService,
                           BookingService bookingService) {
        this.carService = carService;
        this.bookingService = bookingService;
    }

    // 1, 2, 3 - Dashboard statistics
    @GetMapping("/dashboard")
    public Map<String, Long> getDashboardStats() {

        Map<String, Long> stats = new HashMap<>();

        stats.put("totalCars", (long) carService.getAllCars().size());
        stats.put("totalBookings", (long) bookingService.getAllBookings().size());
        stats.put("availableCars", carService.getAvailableCarCount());

        return stats;
    }

    // 4 - Add new car
    @PostMapping("/cars")
    public Car addCar(@RequestBody Car car) {
        return carService.addCar(car);
    }

    // 5 - Update existing car
    @PutMapping("/cars/{carId}")
    public Car updateCar(
            @PathVariable Long carId,
            @RequestBody Car car) {
        return carService.updateCar(carId, car);
    }

    // 6 - Delete car
    @DeleteMapping("/cars/{carId}")
    public String deleteCar(@PathVariable Long carId) {
        carService.deleteCar(carId);
        return "Car deleted successfully";
    }

    // 7 - View all bookings
    @GetMapping("/bookings")
    public List<Booking> getAllBookings() {
        return bookingService.getAllBookings();
    }
}
