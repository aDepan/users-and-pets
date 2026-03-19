package com.example.demo;

import org.springframework.http.HttpMethod;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClientException;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.util.UriComponentsBuilder;

import com.example.demo.model.DogResponse;
import com.example.demo.model.Name;
import com.example.demo.model.RandomUser;
import com.example.demo.model.RandomUserResponse;
import com.example.demo.model.User;
import com.example.demo.model.UserWithPetResponse;

import java.util.ArrayList;
import java.util.List;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

@Service
public class UserService {

	private static final Logger logger = LoggerFactory.getLogger(UserService.class);
	private static final int DEFAULT_RESULTS = 10;
	private static final int MAX_RESULTS_PER_PAGE = 50;
	private static final String DEFAULT_SEED = "users-with-pet";
	private final RestTemplate restTemplate;

	public UserService(RestTemplate restTemplate) {
		this.restTemplate = restTemplate;
	}

	public UserWithPetResponse getUserWithPet(int page, int results, String nationality) {
		int sanitizedPage = page > 0 ? page : 1;
		int sanitizedResults = results > 0 ? Math.min(results, MAX_RESULTS_PER_PAGE) : DEFAULT_RESULTS;
		String sanitizedNationality = nationality != null ? nationality.trim().toUpperCase() : "";

		String userApiUrl = UriComponentsBuilder.fromUriString("https://randomuser.me/api/")
				.queryParam("page", sanitizedPage).queryParam("results", sanitizedResults).queryParam("seed", DEFAULT_SEED)
				.queryParamIfPresent("nat", sanitizedNationality.isBlank() ? java.util.Optional.empty()
						: java.util.Optional.of(sanitizedNationality))
				.toUriString();

		logger.info("[getUserWithPet] External API request url: {}", userApiUrl);

		RandomUserResponse userResponse = getResponse(userApiUrl, RandomUserResponse.class);

		if (userResponse == null) {
			logger.error("External API failed: userResponse={}", userResponse);
			return new UserWithPetResponse(List.of(), sanitizedPage, sanitizedResults, sanitizedNationality, DEFAULT_SEED,
					false);
		}

		logger.info("[getUserWithPet] External API response body: {}", userResponse);

		List<RandomUser> userResults = userResponse.getResults();

		if (userResults == null || userResults.isEmpty()) {
			return new UserWithPetResponse(List.of(), sanitizedPage, sanitizedResults, sanitizedNationality, DEFAULT_SEED,
					false);
		}

		List<User> users = new ArrayList<>();

		for (RandomUser user : userResults) {
			DogResponse dogResponse = getResponse("https://dog.ceo/api/breeds/image/random", DogResponse.class);
			logger.info("[getUserWithPet] Dog API response body: {}", dogResponse);
			String dogImage = dogResponse != null ? safeString(dogResponse.getMessage()) : "";

			users.add(mapToUser(user, dogImage));
		}

		boolean hasMore = users.size() == sanitizedResults;
		return new UserWithPetResponse(users, sanitizedPage, sanitizedResults, sanitizedNationality, DEFAULT_SEED,
				hasMore);
	}

	private User mapToUser(RandomUser user, String dogImage) {
		String id = user.getId() != null ? safeString(user.getId().getValue()) : "";
		String dobDate = user.getDob() != null ? safeString(user.getDob().getDate()) : "";
		int dobAge = user.getDob() != null ? user.getDob().getAge() : 0;

		return new User(id, safeString(user.getGender()), safeString(user.getNat()), buildName(user.getName()),
				safeString(user.getEmail()), new com.example.demo.model.Dob(dobDate, dobAge), safeString(user.getPhone()),
				dogImage);
	}

	private String buildName(Name name) {
		if (name == null)
			return "Unknown";

		String first = safeString(name.getFirst());
		String last = safeString(name.getLast());

		String full = (first + " " + last).trim();
		return full.isEmpty() ? "Unknown" : full;
	}

	private <T> T getResponse(String url, Class<T> responseType) {
		try {
			ResponseEntity<T> response = restTemplate.exchange(url, HttpMethod.GET, null, responseType);
			return response.getBody();
		} catch (RestClientException ex) {
			logger.error("[getResponse] External API call failed for url={}", url, ex);
			return null;
		}
	}

	private String safeString(Object value) {
		return value != null ? value.toString() : "";
	}
}
