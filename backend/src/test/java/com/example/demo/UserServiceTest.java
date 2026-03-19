package com.example.demo;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import java.util.List;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpMethod;
import org.springframework.http.ResponseEntity;
import org.springframework.web.client.RestClientException;
import org.springframework.web.client.RestTemplate;

import com.example.demo.model.Dob;
import com.example.demo.model.DogResponse;
import com.example.demo.model.Name;
import com.example.demo.model.RandomUser;
import com.example.demo.model.RandomUserResponse;
import com.example.demo.model.UserId;
import com.example.demo.model.UserWithPetResponse;

@ExtendWith(MockitoExtension.class)
class UserServiceTest {

	@Mock
	private RestTemplate restTemplate;

	private UserService userService;

	@BeforeEach
	void setUp() {
		userService = new UserService(restTemplate);
	}

	@Test
	void getUserWithPetAggregatesUsersAndDogImages() {
		RandomUserResponse randomUserResponse = new RandomUserResponse(
				List.of(new RandomUser(
						"female",
						"elin.soderberg@example.com",
						"070-221 45 89",
						"SE",
						new Name("Elin", "Soderberg"),
						new Dob("1994-08-15T11:12:45.000Z", 31),
						new UserId("4472103K"))));

		when(restTemplate.exchange(
				eq("https://randomuser.me/api/?page=1&results=1&seed=users-with-pet&nat=SE"),
				eq(HttpMethod.GET),
				eq(null),
				eq(RandomUserResponse.class)))
				.thenReturn(ResponseEntity.ok(randomUserResponse));

		when(restTemplate.exchange(
				eq("https://dog.ceo/api/breeds/image/random"),
				eq(HttpMethod.GET),
				eq(null),
				eq(DogResponse.class)))
				.thenReturn(ResponseEntity.ok(new DogResponse("https://dog.ceo/dog.jpg")));

		UserWithPetResponse response = userService.getUserWithPet(1, 1, "se");

		assertEquals(1, response.getUsers().size());
		assertEquals("Elin Soderberg", response.getUsers().get(0).getName());
		assertEquals("SE", response.getUsers().get(0).getCountry());
		assertEquals("https://dog.ceo/dog.jpg", response.getUsers().get(0).getPetImage());
		assertEquals(1, response.getPage());
		assertEquals(1, response.getResults());
		assertEquals("SE", response.getNationality());
		assertEquals("users-with-pet", response.getSeed());
		assertTrue(response.isHasMore());
	}

	@Test
	void getUserWithPetReturnsEmptyResponseWhenRandomUserFails() {
		when(restTemplate.exchange(
				eq("https://randomuser.me/api/?page=1&results=10&seed=users-with-pet"),
				eq(HttpMethod.GET),
				eq(null),
				eq(RandomUserResponse.class)))
				.thenThrow(new RestClientException("randomuser is down"));

		UserWithPetResponse response = userService.getUserWithPet(1, 10, null);

		assertTrue(response.getUsers().isEmpty());
		assertFalse(response.isHasMore());
		assertEquals(1, response.getPage());
		assertEquals(10, response.getResults());
		verify(restTemplate, times(1)).exchange(
				eq("https://randomuser.me/api/?page=1&results=10&seed=users-with-pet"),
				eq(HttpMethod.GET),
				eq(null),
				eq(RandomUserResponse.class));
	}

	@Test
	void getUserWithPetKeepsUserWhenDogApiFails() {
		RandomUserResponse randomUserResponse = new RandomUserResponse(
				List.of(new RandomUser(
						"male",
						"jon.hansen@example.com",
						"+47 31 44 88 12",
						"NO",
						new Name("Jon", "Hansen"),
						new Dob("1989-01-04T09:00:00.000Z", 37),
						new UserId("1183902P"))));

		when(restTemplate.exchange(
				eq("https://randomuser.me/api/?page=1&results=1&seed=users-with-pet"),
				eq(HttpMethod.GET),
				eq(null),
				eq(RandomUserResponse.class)))
				.thenReturn(ResponseEntity.ok(randomUserResponse));

		when(restTemplate.exchange(
				eq("https://dog.ceo/api/breeds/image/random"),
				eq(HttpMethod.GET),
				eq(null),
				eq(DogResponse.class)))
				.thenThrow(new RestClientException("dog api is down"));

		UserWithPetResponse response = userService.getUserWithPet(1, 1, null);

		assertEquals(1, response.getUsers().size());
		assertEquals("", response.getUsers().get(0).getPetImage());
		assertEquals("Jon Hansen", response.getUsers().get(0).getName());
	}
}
