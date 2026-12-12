package com.school.controller;
import com.school.model.Student;
import com.school.service.StudentService;
import org.springframework.web.bind.annotation.*;
import java.util.List;
@RestController @RequestMapping("/api/students") @CrossOrigin("*")
public class StudentController {
  private final StudentService service;
  public StudentController(StudentService s){this.service=s;}
  @GetMapping public List<Student> getAll(@RequestParam(required=false) String search){ return service.getAll(search); }
  @PostMapping public Student create(@RequestBody Student s){ return service.create(s); }
  @DeleteMapping("/{id}") public void delete(@PathVariable Long id){ service.delete(id); }
}