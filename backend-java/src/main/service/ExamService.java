package com.school.service;
import com.school.model.Exam;
import com.school.repository.ExamRepository;
import org.springframework.stereotype.Service;
import java.util.List;
@Service
public class ExamService {
  private final ExamRepository repo;
  public ExamService(ExamRepository r){this.repo=r;}
  public List<Exam> getAll(){ return repo.findAll(); }
  public Exam create(Exam e){ return repo.save(e); }
}