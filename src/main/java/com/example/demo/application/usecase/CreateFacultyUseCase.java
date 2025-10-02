package com.example.demo.application.usecase;

import com.example.demo.domain.model.Faculty;

public interface CreateFacultyUseCase {
    Faculty execute(String name);
}
