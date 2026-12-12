package com.school.service;
import com.school.model.Fee;
import com.school.repository.FeeRepository;
import org.springframework.stereotype.Service;
import java.util.List;
@Service
public class FeeService {
  private final FeeRepository repo;
  public FeeService(FeeRepository r){this.repo=r;}
  public List<Fee> getAll(String status){
    if(status!=null && !status.isEmpty()) return repo.findByStatus(status);
    return repo.findAll();
  }
  public Fee create(Fee f){ return repo.save(f); }
}