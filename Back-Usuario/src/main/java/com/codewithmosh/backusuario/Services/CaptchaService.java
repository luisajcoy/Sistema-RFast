package com.codewithmosh.backusuario.Services;

import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.client.RestTemplate;

import java.util.Map;

@Service
public class CaptchaService {
    private static final String SECRET = "6LfhSNkrAAAAANN5GgKsOUxNfqh8mpLHhszJdn7F";
    private static final String URL = "https://www.google.com/recaptcha/api/siteverify";

    public boolean validarToken(String token){
        RestTemplate restTemplate = new RestTemplate();

        MultiValueMap   <String, String> params = new LinkedMultiValueMap<>();
        params.add("secret", SECRET);
        params.add("response", token);

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_FORM_URLENCODED);

        HttpEntity<MultiValueMap<String, String>> request = new HttpEntity<>(params, headers);

        ResponseEntity<Map> response =
                restTemplate.postForEntity(URL, request, Map.class);

        Map<String, Object> body = response.getBody();
        System.out.println("Respuesta de Google: " + body);

        return body != null && Boolean.TRUE.equals(body.get("success"));
    }
}
