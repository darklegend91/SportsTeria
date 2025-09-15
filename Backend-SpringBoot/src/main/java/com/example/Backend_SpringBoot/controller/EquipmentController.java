package com.example.Backend_SpringBoot.controller;

import com.example.Backend_SpringBoot.model.Equipment;
import com.example.Backend_SpringBoot.service.EquipmentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
@RequestMapping("/api")
public class EquipmentController {

    @Autowired
    private EquipmentService equipmentService;

    // ---------------- PUBLIC ----------------
    @GetMapping("/equipments")
    public List<Equipment> all() {
        return equipmentService.listAll();
    }

    // ---------------- ADMIN ----------------
    @PostMapping("/admin/equipments")
    public Equipment add(@RequestBody Equipment eq) {
        return equipmentService.add(eq);
    }

    @DeleteMapping("/admin/equipments/{id}")
    public void delete(@PathVariable Long id) {
        equipmentService.delete(id);
    }
}

