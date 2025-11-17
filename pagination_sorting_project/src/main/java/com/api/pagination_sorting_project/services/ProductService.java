package com.api.pagination_sorting_project.services;

import com.api.pagination_sorting_project.payload.ProductDTO;
import com.api.pagination_sorting_project.payload.ProductResponse;
import com.api.pagination_sorting_project.payload.ProductsInfo;
import org.springframework.http.ResponseEntity;

import java.util.List;

public interface ProductService {
    ResponseEntity<ProductResponse> addProduct(List<ProductDTO> productDTOList, Long categoryId);
    ResponseEntity<ProductsInfo> getAllProducts(int pageNumber, int pageSize, String sortBy, String orderBy, String keyword, String category);
}
