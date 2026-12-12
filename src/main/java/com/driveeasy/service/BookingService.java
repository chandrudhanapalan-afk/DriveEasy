
package com.driveeasy.service;

import com.driveeasy.entity.Booking;
import com.driveeasy.entity.Car;
import com.driveeasy.repository.BookingRepository;
import com.driveeasy.repository.CarRepository;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.UUID;

@Service
public class BookingService {

    private final BookingRepository bookingRepository;
    private final CarRepository carRepository;

    public BookingService(BookingRepository bookingRepository,
                          CarRepository carRepository) {
        this.bookingRepository = bookingRepository;
        this.carRepository = carRepository;
    }

    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }

    public List<Booking> getBookingsByEmail(String email) {
        return bookingRepository.findByEmailIgnoreCase(email);
    }

    public Booking addBooking(Booking booking) {

        if (booking.getCar() == null || booking.getCar().getCarId() == null) {
            throw new RuntimeException("Please select a car");
        }

        Car car = carRepository.findById(booking.getCar().getCarId())
                .orElseThrow(() -> new RuntimeException("Car not found"));

        LocalDate pickup = booking.getPickupDate();
        LocalDate returnDate = booking.getReturnDate();

        if (pickup == null || returnDate == null ||
                !returnDate.isAfter(pickup)) {
            throw new RuntimeException("Invalid booking dates");
        }

        if (pickup.isBefore(LocalDate.now())) {
            throw new RuntimeException("Pickup date cannot be in the past");
        }

        // Check car availability
        if (Boolean.FALSE.equals(car.getAvailability())) {
            throw new RuntimeException("This car is currently unavailable");
        }

        // Prevent overlapping bookings
        boolean alreadyBooked =
                bookingRepository
                        .existsByCar_CarIdAndBookingStatusNotAndPickupDateLessThanAndReturnDateGreaterThan(
                                car.getCarId(),
                                "CANCELLED",
                                returnDate,
                                pickup
                        );

        if (alreadyBooked) {
            throw new RuntimeException(
                    "This car is already booked for the selected dates"
            );
        }

        long days = ChronoUnit.DAYS.between(pickup, returnDate);

        BigDecimal baseAmount = car.getPricePerDay()
                .multiply(BigDecimal.valueOf(days));

        BigDecimal tax = baseAmount.multiply(new BigDecimal("0.12"));

        BigDecimal deposit = new BigDecimal("2000");

        BigDecimal total = baseAmount.add(tax).add(deposit);

        booking.setCar(car);
        booking.setNumberOfDays((int) days);
        booking.setBaseAmount(baseAmount);
        booking.setTax(tax);
        booking.setDeposit(deposit);
        booking.setTotalAmount(total);

        booking.setBookingCode("DE-" +
                UUID.randomUUID().toString().substring(0, 8).toUpperCase());

        booking.setBookingStatus("CONFIRMED");
        booking.setCreatedAt(LocalDateTime.now());

        return bookingRepository.save(booking);
    }

    public Booking cancelBooking(Long bookingId) {

        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new RuntimeException("Booking not found"));

        if ("CANCELLED".equals(booking.getBookingStatus())) {
            throw new RuntimeException("Booking is already cancelled");
        }

        booking.setBookingStatus("CANCELLED");

        return bookingRepository.save(booking);
    }
}
