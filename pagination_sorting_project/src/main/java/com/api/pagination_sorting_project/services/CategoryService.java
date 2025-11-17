package com.api.pagination_sorting_project.services;

import com.api.pagination_sorting_project.payload.CategoryDTO;
import com.api.pagination_sorting_project.payload.CategoryInfo;
import com.api.pagination_sorting_project.payload.CategoryResponse;
import org.springframework.http.ResponseEntity;

import java.util.List;

public interface CategoryService {
    public ResponseEntity<CategoryResponse> addCategory(CategoryDTO categoryDTO);

    ResponseEntity<CategoryInfo> getAllCategory(int pageNumber, int pageSize, String sortBy, String orderBy);
}
