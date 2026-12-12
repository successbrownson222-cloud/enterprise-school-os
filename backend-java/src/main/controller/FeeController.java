package com.school.controller;
import com.school.model.Fee;
import com.school.service.FeeService;
import org.springframework.web.bind.annotation.*;
import java.util.List;
@RestController @RequestMapping("/api/fees") @CrossOrigin("*")
public class FeeController {
  private final FeeService service;
  public FeeController(FeeService s){this.service=s;}
  @GetMapping public List<Fee> getAll(@RequestParam(required=false) String status){ return service.getAll(status); }
  @PostMapping public Fee create(@RequestBody Fee f){ return service.create(f); }
}