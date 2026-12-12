package com.school.model;
import jakarta.persistence.*;
import java.time.LocalDate;
@Entity @Table(name="exams")
public class Exam {
  @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
  private String subject; private String className; private LocalDate examDate; private String status="Scheduled";
  public Long getId(){return id;} public void setId(Long id){this.id=id;}
  public String getSubject(){return subject;} public void setSubject(String s){this.subject=s;}
  public String getClassName(){return className;} public void setClassName(String c){this.className=c;}
  public LocalDate getExamDate(){return examDate;} public void setExamDate(LocalDate d){this.examDate=d;}
  public String getStatus(){return status;} public void setStatus(String s){this.status=s;}
}