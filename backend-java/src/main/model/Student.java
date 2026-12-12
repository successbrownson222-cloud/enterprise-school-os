package com.school.model;
import jakarta.persistence.*;
@Entity @Table(name="students")
public class Student {
  @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
  private String name; private String schoolName; private String className; private String status="Active";
  public Long getId(){return id;} public void setId(Long id){this.id=id;}
  public String getName(){return name;} public void setName(String n){this.name=n;}
  public String getSchoolName(){return schoolName;} public void setSchoolName(String s){this.schoolName=s;}
  public String getClassName(){return className;} public void setClassName(String c){this.className=c;}
  public String getStatus(){return status;} public void setStatus(String s){this.status=s;}
}