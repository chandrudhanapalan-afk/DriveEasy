
package com.driveeasy.repository;

import com.driveeasy.entity.Booking;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface BookingRepository extends JpaRepository<Booking, Long> {

    List<Booking> findByEmailIgnoreCase(String email);

    boolean existsByCar_CarIdAndBookingStatusNotAndPickupDateLessThanAndReturnDateGreaterThan(
            Long carId,
            String bookingStatus,
            LocalDate returnDate,
            LocalDate pickupDate
    );
}
