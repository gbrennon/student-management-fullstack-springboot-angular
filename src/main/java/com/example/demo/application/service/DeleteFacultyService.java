package com.example.demo.application.service;

import com.example.demo.application.usecase.DeleteFacultyUseCase;
import com.example.demo.domain.repository.FacultyRepository;
import com.example.demo.exception.APIEntityNotFoundException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class DeleteFacultyService implements DeleteFacultyUseCase {

    private final FacultyRepository facultyRepository;

    @Autowired
    public DeleteFacultyService(FacultyRepository facultyRepository) {
        this.facultyRepository = facultyRepository;
    }

    @Override
    public void execute(Integer id) {
        if (!facultyRepository.existsById(id)) {
            throw new APIEntityNotFoundException("Faculty with id " + id + " does not exist");
        }
        
        facultyRepository.deleteById(id);
        System.out.println("Faculty with id " + id + " has been deleted");
    }
}
