package com.example.demo.application.usecase;

import com.example.demo.domain.model.Faculty;

public interface UpdateFacultyUseCase {
    Faculty execute(Integer id, String name);
}
