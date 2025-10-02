package com.example.demo.infrastructure.repository;

import com.example.demo.domain.model.Faculty;
import com.example.demo.domain.repository.FacultyRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

interface JpaFacultyRepository extends JpaRepository<Faculty, Integer> {
    Optional<Faculty> findFacultyByName(String name);
    boolean existsByName(String name);
}

@Repository
public class FacultyRepositoryImpl implements FacultyRepository {

    private final JpaFacultyRepository jpaFacultyRepository;

    @Autowired
    public FacultyRepositoryImpl(JpaFacultyRepository jpaFacultyRepository) {
        this.jpaFacultyRepository = jpaFacultyRepository;
    }

    @Override
    public List<Faculty> findAll() {
        return jpaFacultyRepository.findAll();
    }

    @Override
    public Optional<Faculty> findById(Integer id) {
        return jpaFacultyRepository.findById(id);
    }

    @Override
    public Optional<Faculty> findByName(String name) {
        return jpaFacultyRepository.findFacultyByName(name);
    }

    @Override
    public Faculty save(Faculty faculty) {
        return jpaFacultyRepository.save(faculty);
    }

    @Override
    public void deleteById(Integer id) {
        jpaFacultyRepository.deleteById(id);
    }

    @Override
    public boolean existsById(Integer id) {
        return jpaFacultyRepository.existsById(id);
    }

    @Override
    public boolean existsByName(String name) {
        return jpaFacultyRepository.existsByName(name);
    }
}
