package com.api.pagination_sorting_project.controllers;

import com.api.pagination_sorting_project.payload.CategoryDTO;
import com.api.pagination_sorting_project.payload.CategoryInfo;
import com.api.pagination_sorting_project.payload.CategoryResponse;
import com.api.pagination_sorting_project.services.CategoryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class CategoryController {
    @Autowired
    private CategoryService categoryService;


    //adding some of the categories inside the db
    @PostMapping("/admin/categories")
    public ResponseEntity<CategoryResponse> addCategory(@RequestBody(required = true) CategoryDTO categoryDTO) {
        return categoryService.addCategory(categoryDTO);
    }

    @GetMapping("/public/categories")
    public ResponseEntity<CategoryInfo> getAllCategories(
            @RequestParam(defaultValue = "0") int pageNumber,
            @RequestParam(defaultValue = "5") int pageSize,
            @RequestParam(defaultValue = "categoryName") String sortBy,
            @RequestParam(defaultValue = "asc") String orderBy
    ) {
        return categoryService.getAllCategory(pageNumber, pageSize,sortBy ,orderBy );
    }

}
