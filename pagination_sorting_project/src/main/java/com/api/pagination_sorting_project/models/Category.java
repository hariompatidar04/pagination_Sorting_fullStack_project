package com.api.pagination_sorting_project.models;

import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.*;
import lombok.Data;
import lombok.RequiredArgsConstructor;

import java.util.List;

@Data
@RequiredArgsConstructor
@Entity
@Table(name="categories")
public class Category
{
    @Id
    @GeneratedValue(strategy= GenerationType.IDENTITY)
    private Long categoryId;

    private String categoryName;


    @OneToMany(mappedBy = "category")
    @JsonManagedReference
    private List<Product> products;

    public Category(String categoryName) {
    }
}
