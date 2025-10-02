package com.example.demo.application.usecase;

import com.example.demo.domain.model.Faculty;

import java.util.List;

public interface GetAllFacultiesUseCase {
    List<Faculty> execute();
}
