package com.example.demo.student.infrastructure;

import com.example.demo.student.Student;
import com.example.demo.student.StudentRepository;
import com.example.demo.student.domain.StudentRepositoryPort;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Optional;

@Component
public class StudentRepositoryAdapter implements StudentRepositoryPort {

    private final StudentRepository studentRepository;

    @Autowired
    public StudentRepositoryAdapter(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    @Override
    public List<Student> findAll() {
        System.out.println("StudentRepositoryAdapter: findAll method called");
        List<Student> students = studentRepository.findAll();
        System.out.println("StudentRepositoryAdapter: Retrieved " + students.size() + " students");
        return students;
    }

    @Override
    public Optional<Student> findById(Integer id) {
        return studentRepository.findById(id);
    }

    @Override
    public <S extends Student> S save(S entity) {
        return studentRepository.save(entity);
    }

    @Override
    public void deleteById(Integer id) {
        studentRepository.deleteById(id);
    }

    @Override
    public Optional<Student> findStudentByEmail(String email) {
        return studentRepository.findStudentByEmail(email);
    }

    @Override
    public List<Student> findStudentInWhichFaculty(int facultyId) {
        return studentRepository.findStudentInWhichFaculty(facultyId);
    }
}
