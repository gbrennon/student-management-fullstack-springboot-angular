package com.example.demo.infrastructure.repository;

import com.example.demo.domain.model.Classroom;
import com.example.demo.domain.repository.ClassroomRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

interface JpaClassroomRepository extends JpaRepository<Classroom, Integer> {
    Optional<Classroom> findClassroomByName(String name);
    boolean existsByName(String name);
}

@Repository
public class ClassroomRepositoryImpl implements ClassroomRepository {

    private final JpaClassroomRepository jpaClassroomRepository;

    @Autowired
    public ClassroomRepositoryImpl(JpaClassroomRepository jpaClassroomRepository) {
        this.jpaClassroomRepository = jpaClassroomRepository;
    }

    @Override
    public List<Classroom> findAll() {
        return jpaClassroomRepository.findAll();
    }

    @Override
    public Optional<Classroom> findById(Integer id) {
        return jpaClassroomRepository.findById(id);
    }

    @Override
    public Optional<Classroom> findByName(String name) {
        return jpaClassroomRepository.findClassroomByName(name);
    }

    @Override
    public Classroom save(Classroom classroom) {
        return jpaClassroomRepository.save(classroom);
    }

    @Override
    public void deleteById(Integer id) {
        jpaClassroomRepository.deleteById(id);
    }

    @Override
    public boolean existsById(Integer id) {
        return jpaClassroomRepository.existsById(id);
    }

    @Override
    public boolean existsByName(String name) {
        return jpaClassroomRepository.existsByName(name);
    }
}
