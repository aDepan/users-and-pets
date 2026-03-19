package com.example.demo.model;

import java.util.List;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class UserWithPetResponse {

    private List<User> users;
    private int page;
    private int results;
    private String nationality;
    private String seed;
    private boolean hasMore;
}
