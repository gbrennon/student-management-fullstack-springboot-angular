package com.example.demo.faculty;

import com.example.demo.application.usecase.*;
import com.example.demo.domain.model.Faculty;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping(path = "faculty")
public class FacultyController {

    private final GetAllFacultiesUseCase getAllFacultiesUseCase;
    private final GetFacultyByIdUseCase getFacultyByIdUseCase;
    private final CreateFacultyUseCase createFacultyUseCase;
    private final UpdateFacultyUseCase updateFacultyUseCase;
    private final DeleteFacultyUseCase deleteFacultyUseCase;

    @Autowired
    public FacultyController(
            GetAllFacultiesUseCase getAllFacultiesUseCase,
            GetFacultyByIdUseCase getFacultyByIdUseCase,
            CreateFacultyUseCase createFacultyUseCase,
            UpdateFacultyUseCase updateFacultyUseCase,
            DeleteFacultyUseCase deleteFacultyUseCase) {
        this.getAllFacultiesUseCase = getAllFacultiesUseCase;
        this.getFacultyByIdUseCase = getFacultyByIdUseCase;
        this.createFacultyUseCase = createFacultyUseCase;
        this.updateFacultyUseCase = updateFacultyUseCase;
        this.deleteFacultyUseCase = deleteFacultyUseCase;
    }

    @GetMapping
    public List<Faculty> getFacultyList()
    {
        return getAllFacultiesUseCase.execute();
    }

    @GetMapping(path = "/get/{facultyId}")
    public Faculty getOneFaculty(@PathVariable("facultyId") Integer facultyId)
    {
        return getFacultyByIdUseCase.execute(facultyId);
    }

    @PostMapping(path = "/add")
    public void addFaculty(@RequestBody Faculty faculty)
    {
        createFacultyUseCase.execute(faculty.getName());
    }

    @DeleteMapping(path = "/delete/{facultyId}")
    public void deleteFaculty(@PathVariable("facultyId") Integer facultyId)
    {
        deleteFacultyUseCase.execute(facultyId);
    }

    @PutMapping(path = "/update")
    public void updateFaculty(@RequestBody Faculty faculty)
    {
        updateFacultyUseCase.execute(faculty.getId(), faculty.getName());
    }
}
