package com.school.service;
import com.school.model.Student;
import com.school.repository.StudentRepository;
import org.springframework.stereotype.Service;
import java.util.List;
@Service
public class StudentService {
  private final StudentRepository repo;
  public StudentService(StudentRepository r){this.repo=r;}
  public List<Student> getAll(String search){
    if(search!=null && !search.isEmpty()) return repo.findByNameContainingIgnoreCase(search);
    return repo.findAll();
  }
  public Student create(Student s){ return repo.save(s); }
  public void delete(Long id){ repo.deleteById(id); }
}