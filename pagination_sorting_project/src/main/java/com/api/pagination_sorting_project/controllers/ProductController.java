package com.api.pagination_sorting_project.controllers;

import com.api.pagination_sorting_project.payload.ProductDTO;
import com.api.pagination_sorting_project.payload.ProductResponse;
import com.api.pagination_sorting_project.payload.ProductsInfo;
import com.api.pagination_sorting_project.services.ProductService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class ProductController {
    @Autowired
    private ProductService productService;

    @PostMapping("/admin/products/{categoryId}")
    public ResponseEntity<ProductResponse> addProducts(
            @RequestBody(required = false) List<ProductDTO> productDTO,
            @PathVariable(name="categoryId",required = true) Long categoryId
            ){
        return productService.addProduct(productDTO,categoryId);
    }

    //get All Products
    @GetMapping("/public/products")
    public ResponseEntity<ProductsInfo> getAllProducts(
            @RequestParam(name="keyword",required = false)String keyword,
            @RequestParam(name="category",required = false) String category,
            @RequestParam(name="pageNumber",defaultValue = "0") int pageNumber,
            @RequestParam(name="pageSize",defaultValue = "16") int pageSize,
            @RequestParam(name="sortBy",defaultValue = "price") String sortBy,
            @RequestParam(name="orderBy",defaultValue = "asc") String orderBy
    ){
        return productService.getAllProducts(pageNumber,pageSize,sortBy,orderBy,keyword,category);
    }

}
