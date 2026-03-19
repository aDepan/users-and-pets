package com.example.demo.model;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class User {

    private String id;
    private String gender;
    private String country;
    private String name;
    private String email;
    private Dob dob;
    private String phone;
    private String petImage;
}
