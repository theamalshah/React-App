package com.example.products.service;

import io.micrometer.core.instrument.Counter;
import io.micrometer.core.instrument.MeterRegistry;
import org.springframework.stereotype.Service;

@Service
public class ProductMetricsService {

    private final Counter productCreationsCounter;

    public ProductMetricsService(MeterRegistry registry) {
        this.productCreationsCounter = Counter.builder("products_created_total")
                .description("Total number of products created")
                .register(registry);
    }

    public void recordProductCreation() {
        productCreationsCounter.increment();
    }
}
