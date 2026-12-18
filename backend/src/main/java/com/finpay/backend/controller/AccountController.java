package com.finpay.backend.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/accounts")
public class AccountController {

    @GetMapping("/balance")
    public Map<String, Object> getBalance() {

        return Map.of(
            "accountHolder", "Akhila",
            "accountNumber", "FIN1001",
            "balance", 50000,
            "currency", "INR"
        );
    }
}
