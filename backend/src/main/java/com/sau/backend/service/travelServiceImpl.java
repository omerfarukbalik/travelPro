package com.sau.backend.service;


import com.sau.backend.dtos.busDTO;
import com.sau.backend.dtos.passengerDTO;
import com.sau.backend.dtos.travelDTO;
import com.sau.backend.exception.errorMessages;
import com.sau.backend.exception.resourceAlreadyExistsException;
import com.sau.backend.exception.resourceNotFoundException;
import com.sau.backend.model.bus;
import com.sau.backend.model.passenger;
import com.sau.backend.model.travel;
import com.sau.backend.repository.busRepository;
import com.sau.backend.repository.passengerRepository;
import com.sau.backend.repository.travelRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class travelServiceImpl implements travelService {
    private final travelRepository travelRepository;
    private final passengerRepository passengerRepository;
    private final busRepository busRepository;

    public travelServiceImpl(travelRepository travelRepository, passengerRepository passengerRepository, busRepository busRepository) {
        this.travelRepository = travelRepository;
        this.passengerRepository = passengerRepository;
        this.busRepository = busRepository;
    }
    public travelDTO getTravelById(Long id) {
        travel t = travelRepository.findById(id)
                .orElseThrow(() -> new resourceNotFoundException(errorMessages.ERROR_TRAVEL_NOT_FOUND + ": " + id));
        return toTravelDTO(t);
    }
    @Transactional(readOnly = true)
    public List<travelDTO> getAllTravel() {
        return travelRepository.findAllWithPassengerAndBus().stream().map(this::toTravelDTO).toList();
    }
    public travelDTO createTravel(travel travel) {
        if (travelRepository.findById(travel.getId()).isPresent()) {
            throw new resourceAlreadyExistsException(errorMessages.ERROR_TRAVEL_ALREADY_EXIST + ": " + travel.getId());
        }
        attachRelations(travel);
        return toTravelDTO(travelRepository.save(travel));
    }
    public travelDTO updateTravel(Long id, travel travel) {
        travelRepository.findById(id)
                .orElseThrow(() -> new resourceNotFoundException(errorMessages.ERROR_TRAVEL_NOT_FOUND + ": " + id));
        travel.setId(id);
        attachRelations(travel);
        return toTravelDTO(travelRepository.save(travel));
    }
    public void deleteTravel(Long id) {
        travelRepository.findById(id)
                .orElseThrow(() -> new resourceNotFoundException(errorMessages.ERROR_TRAVEL_NOT_FOUND + ": " + id));
        travelRepository.deleteById(id);
    }

    private travelDTO toTravelDTO(travel t) {
        travelDTO travelDTO = new travelDTO(t.getId(), t.getDate(), t.getTime(), t.getPrice(), t.getSeat());
        if (t.getPassenger() != null) {
            passengerDTO passengerDTO = new passengerDTO(
                    t.getPassenger().getId(),
                    t.getPassenger().getName(),
                    t.getPassenger().getAddress(),
                    t.getPassenger().getTelephone(),
                    t.getPassenger().getPhoto()
            );
            travelDTO.setPassengerDTO(passengerDTO);
        }
        if (t.getBus() != null) {
            busDTO busDTO = new busDTO(
                    t.getBus().getId(),
                    t.getBus().getAgency(),
                    t.getBus().getOrigin(),
                    t.getBus().getDestination()
            );
            travelDTO.setBusDTO(busDTO);
        }
        return travelDTO;
    }

    private void attachRelations(travel travel) {
        if (travel.getPassenger() == null || travel.getPassenger().getId() == 0) {
            throw new resourceNotFoundException(errorMessages.ERROR_PASSENGER_NOT_FOUND);
        }
        if (travel.getBus() == null || travel.getBus().getId() == 0) {
            throw new resourceNotFoundException(errorMessages.ERROR_BUS_NOT_FOUND);
        }
        passenger passenger = passengerRepository.findById(travel.getPassenger().getId())
                .orElseThrow(() -> new resourceNotFoundException(errorMessages.ERROR_PASSENGER_NOT_FOUND + ": " + travel.getPassenger().getId()));
        bus bus = busRepository.findById(travel.getBus().getId())
                .orElseThrow(() -> new resourceNotFoundException(errorMessages.ERROR_BUS_NOT_FOUND + ": " + travel.getBus().getId()));
        travel.setPassenger(passenger);
        travel.setBus(bus);
    }
}
