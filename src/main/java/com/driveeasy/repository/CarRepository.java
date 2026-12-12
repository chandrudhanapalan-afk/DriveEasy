
package com.driveeasy.repository;

import com.driveeasy.entity.Car;
import com.driveeasy.entity.Booking;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Repository
public interface CarRepository extends JpaRepository<Car, Long> {

    @Query("""
        SELECT c FROM Car c
        WHERE c.availability = true
        AND (:location IS NULL OR
             LOWER(c.location) LIKE LOWER(CONCAT('%', :location, '%')))
        AND (:carType IS NULL OR
             LOWER(c.carType) = LOWER(:carType))
        AND (:fuelType IS NULL OR
             LOWER(c.fuelType) = LOWER(:fuelType))
        AND (:minPrice IS NULL OR c.pricePerDay >= :minPrice)
        AND (:maxPrice IS NULL OR c.pricePerDay <= :maxPrice)
        AND (
            :pickupDate IS NULL OR
            NOT EXISTS (
                SELECT b FROM Booking b
                WHERE b.car = c
                AND b.bookingStatus <> 'CANCELLED'
                AND b.pickupDate < :returnDate
                AND b.returnDate > :pickupDate
            )
        )
        """)
    List<Car> searchCars(
            @Param("location") String location,
            @Param("carType") String carType,
            @Param("fuelType") String fuelType,
            @Param("minPrice") BigDecimal minPrice,
            @Param("maxPrice") BigDecimal maxPrice,
            @Param("pickupDate") LocalDate pickupDate,
            @Param("returnDate") LocalDate returnDate
    );

    long countByAvailabilityTrue();
}
