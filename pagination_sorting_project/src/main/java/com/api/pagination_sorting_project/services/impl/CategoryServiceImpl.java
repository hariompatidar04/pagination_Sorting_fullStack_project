package com.api.pagination_sorting_project.services.impl;

import com.api.pagination_sorting_project.models.Category;
import com.api.pagination_sorting_project.payload.CategoryDTO;
import com.api.pagination_sorting_project.payload.CategoryInfo;
import com.api.pagination_sorting_project.payload.CategoryResponse;
import com.api.pagination_sorting_project.repos.CategoryRepository;
import com.api.pagination_sorting_project.services.CategoryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CategoryServiceImpl implements CategoryService {
    @Autowired
    private CategoryRepository categoryRepository;

    @Override
    public ResponseEntity<CategoryResponse> addCategory(CategoryDTO categoryDTO) {
        try {
            if (categoryDTO.getCategoryName().isEmpty()) {
                return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                        .body(new CategoryResponse(null, "category name must not be empty"));
            }

            Category category = new Category();
            category.setCategoryName(categoryDTO.getCategoryName());

            Category savedCategory = categoryRepository.save(category);
            CategoryResponse categoryResponse = new CategoryResponse(
                    savedCategory.getCategoryId(),
                    savedCategory.getCategoryName()
            );

            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(categoryResponse);
        } catch (Exception e) {
            e.printStackTrace(); // or better: use logger
            return ResponseEntity
                    .status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new CategoryResponse(null, "Failed to create category: " + e.getMessage()));
        }
    }

    @Override
    public ResponseEntity<CategoryInfo> getAllCategory(int pageNumber, int pageSize, String sortBy, String orderBy) {

        Sort sort=orderBy.equalsIgnoreCase("asc")
                ?Sort.by(sortBy).ascending() : Sort.by(sortBy).descending();

        Pageable pageDetail= PageRequest.of(pageNumber, pageSize,sort);

         Page<Category> categories=categoryRepository.findAll(pageDetail);

        List<CategoryResponse> categoryResponseList=
                categories.getContent()
                .stream()
                .map(category ->
                     new CategoryResponse(
                    category.getCategoryId(),
                    category.getCategoryName()
                )).toList();

        CategoryInfo productsInfo=new CategoryInfo();
        productsInfo.setContent(categoryResponseList);
        productsInfo.setPageNumber(pageDetail.getPageNumber());
        productsInfo.setPageSize(pageDetail.getPageSize());
        productsInfo.setTotalElements(categories.getTotalElements());
        productsInfo.setTotalPages(categories.getTotalPages());
        productsInfo.setLastPage(categories.isLast());
        return ResponseEntity.ok(productsInfo);
    }
}
