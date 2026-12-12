package com.school.controller;
import com.school.model.Exam;
import com.school.service.ExamService;
import org.springframework.web.bind.annotation.*;
import java.util.List;
@RestController @RequestMapping("/api/exams") @CrossOrigin("*")
public class ExamController {
  private final ExamService service;
  public ExamController(ExamService s){this.service=s;}
  @GetMapping public List<Exam> getAll(){ return service.getAll(); }
  @PostMapping public Exam create(@RequestBody Exam e){ return service.create(e); }
}