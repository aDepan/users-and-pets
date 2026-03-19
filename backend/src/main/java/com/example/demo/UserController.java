package com.example.demo;

import org.springframework.web.bind.annotation.*;

import com.example.demo.model.UserWithPetResponse;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping("/users-with-pet")
    public UserWithPetResponse getUserWithPet(@RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "10") int results, @RequestParam(required = false) String nationality) {
        return userService.getUserWithPet(page, results, nationality);
    }
}
