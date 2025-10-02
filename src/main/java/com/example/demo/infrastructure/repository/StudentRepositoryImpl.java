package com.example.demo.infrastructure.repository;

import com.example.demo.domain.model.Student;
import com.example.demo.domain.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

interface JpaStudentRepository extends JpaRepository<Student, Integer> {
    Optional<Student> findStudentByEmail(String email);
    boolean existsByEmail(String email);
    
    @Query("SELECT s FROM Student s WHERE s.classroom.faculty.id = :facultyId")
    List<Student> findStudentInWhichFaculty(@Param("facultyId") Integer facultyId);
}

@Repository
public class StudentRepositoryImpl implements StudentRepository {

    private final JpaStudentRepository jpaStudentRepository;

    @Autowired
    public StudentRepositoryImpl(JpaStudentRepository jpaStudentRepository) {
        this.jpaStudentRepository = jpaStudentRepository;
    }

    @Override
    public List<Student> findAll() {
        return jpaStudentRepository.findAll();
    }

    @Override
    public Optional<Student> findById(Integer id) {
        return jpaStudentRepository.findById(id);
    }

    @Override
    public Optional<Student> findByEmail(String email) {
        return jpaStudentRepository.findStudentByEmail(email);
    }

    @Override
    public List<Student> findByFacultyId(Integer facultyId) {
        return jpaStudentRepository.findStudentInWhichFaculty(facultyId);
    }

    @Override
    public Student save(Student student) {
        return jpaStudentRepository.save(student);
    }

    @Override
    public void deleteById(Integer id) {
        jpaStudentRepository.deleteById(id);
    }

    @Override
    public boolean existsById(Integer id) {
        return jpaStudentRepository.existsById(id);
    }

    @Override
    public boolean existsByEmail(String email) {
        return jpaStudentRepository.existsByEmail(email);
    }
}
