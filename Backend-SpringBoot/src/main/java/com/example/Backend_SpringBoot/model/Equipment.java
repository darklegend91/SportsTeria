package com.example.Backend_SpringBoot.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
public class Equipment {

    // Getters and Setters
    @Setter
    @Getter
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Setter @Getter
    private String name;
    @Setter @Getter
    private Integer totalQuantity;
    @Setter @Getter
    private Integer allottedQuantity;
    public int getAvailable() {
        return totalQuantity - allottedQuantity;
    }

}
