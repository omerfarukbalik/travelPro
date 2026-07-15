package com.sau.backend.repository;

import com.sau.backend.model.travel;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface travelRepository extends JpaRepository<travel, Long> {
    @Query("select t from travel t left join fetch t.passenger left join fetch t.bus")
    List<travel> findAllWithPassengerAndBus();
}
