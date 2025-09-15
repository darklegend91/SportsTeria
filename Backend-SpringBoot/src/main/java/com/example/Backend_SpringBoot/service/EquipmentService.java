package com.example.Backend_SpringBoot.service;

import com.example.Backend_SpringBoot.model.Equipment;
import com.example.Backend_SpringBoot.repository.EquipmentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EquipmentService {

    @Autowired
    private EquipmentRepository equipmentRepository;

    public List<Equipment> listAll() {
        return equipmentRepository.findAll();
    }

    public Equipment add(Equipment eq) {
        return equipmentRepository.save(eq);
    }

    public void delete(Long id) {
        equipmentRepository.deleteById(id);
    }
}
