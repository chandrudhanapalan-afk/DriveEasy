
package com.driveeasy.service;

import com.driveeasy.entity.Car;
import com.driveeasy.repository.CarRepository;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Service
public class CarService {

    private final CarRepository carRepository;

    public CarService(CarRepository carRepository) {
        this.carRepository = carRepository;
    }

    public List<Car> getAllCars() {
        return carRepository.findAll();
    }

    public Car getCarById(Long carId) {
        return carRepository.findById(carId)
                .orElseThrow(() -> new RuntimeException("Car not found"));
    }

    public Car addCar(Car car) {
        return carRepository.save(car);
    }

    public Car updateCar(Long carId, Car updatedCar) {

        Car existingCar = getCarById(carId);

        existingCar.setCarName(updatedCar.getCarName());
        existingCar.setBrand(updatedCar.getBrand());
        existingCar.setCarType(updatedCar.getCarType());
        existingCar.setFuelType(updatedCar.getFuelType());
        existingCar.setTransmission(updatedCar.getTransmission());
        existingCar.setPricePerDay(updatedCar.getPricePerDay());
        existingCar.setLocation(updatedCar.getLocation());
        existingCar.setImageUrl(updatedCar.getImageUrl());
        existingCar.setDescription(updatedCar.getDescription());
        existingCar.setAvailability(updatedCar.getAvailability());

        return carRepository.save(existingCar);
    }

    public void deleteCar(Long carId) {
        Car car = getCarById(carId);
        carRepository.delete(car);
    }

    public long getAvailableCarCount() {
        return carRepository.countByAvailabilityTrue();
    }

    public List<Car> filterCars(
            String location,
            String carType,
            String fuelType,
            BigDecimal minPrice,
            BigDecimal maxPrice,
            LocalDate pickupDate,
            LocalDate returnDate) {

        if (location != null && location.isBlank()) {
            location = null;
        }

        if (carType != null && carType.isBlank()) {
            carType = null;
        }

        if (fuelType != null && fuelType.isBlank()) {
            fuelType = null;
        }

        if ((minPrice != null &&
                minPrice.compareTo(BigDecimal.ZERO) < 0)
                || (maxPrice != null &&
                maxPrice.compareTo(BigDecimal.ZERO) < 0)) {

            throw new RuntimeException("Price cannot be negative");
        }

        if (minPrice != null && maxPrice != null
                && maxPrice.compareTo(minPrice) < 0) {

            throw new RuntimeException("Invalid price range");
        }

        if ((pickupDate == null && returnDate != null)
                || (pickupDate != null && returnDate == null)) {

            throw new RuntimeException(
                    "Please select both pickup and return dates");
        }

        if (pickupDate != null) {

            if (pickupDate.isBefore(LocalDate.now())) {
                throw new RuntimeException(
                        "Pickup date cannot be in the past");
            }

            if (!returnDate.isAfter(pickupDate)) {
                throw new RuntimeException(
                        "Return date must be after pickup date");
            }
        }

        return carRepository.searchCars(
                location,
                carType,
                fuelType,
                minPrice,
                maxPrice,
                pickupDate,
                returnDate
        );
    }
}
