package com.school.model;
import jakarta.persistence.*;
import java.math.BigDecimal;
@Entity @Table(name="fees")
public class Fee {
  @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
  private String studentName; private BigDecimal amount; private String status="Outstanding";
  public Long getId(){return id;} public void setId(Long id){this.id=id;}
  public String getStudentName(){return studentName;} public void setStudentName(String s){this.studentName=s;}
  public BigDecimal getAmount(){return amount;} public void setAmount(BigDecimal a){this.amount=a;}
  public String getStatus(){return status;} public void setStatus(String s){this.status=s;}
}