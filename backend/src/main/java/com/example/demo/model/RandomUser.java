package com.example.demo.model;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class RandomUser {
	private String gender;
	private String email;
	private String phone;
	private String nat;
	private Name name;
	private Dob dob;
	private UserId id;
}
