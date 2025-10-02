package com.example.demo.application.usecase;

import com.example.demo.domain.model.Faculty;

public interface GetFacultyByIdUseCase {
    Faculty execute(Integer id);
}
