package com.api.pagination_sorting_project.services.impl;

import com.api.pagination_sorting_project.models.Category;
import com.api.pagination_sorting_project.models.Product;
import com.api.pagination_sorting_project.payload.ProductDTO;
import com.api.pagination_sorting_project.payload.ProductResponse;
import com.api.pagination_sorting_project.payload.ProductsInfo;
import com.api.pagination_sorting_project.repos.CategoryRepository;
import com.api.pagination_sorting_project.repos.ProductRepository;
import com.api.pagination_sorting_project.services.ProductService;
import jakarta.persistence.criteria.Predicate;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProductServiceImpl implements ProductService {
    @Autowired
    private ProductRepository productRepository;
    @Autowired
    private CategoryRepository categoryRepository;

    @Override
    public ResponseEntity<ProductResponse> addProduct(List<ProductDTO> productDTOList, Long categoryId) {

        Category category=categoryRepository.findById(categoryId).orElseThrow(
                ()->new RuntimeException("Category not found!"));

        productDTOList.forEach(map->{
                Product product=new Product();
                product.setCategory(category);
                product.setProductName(map.getProductName());
                product.setQuantity(map.getQuantity());
                product.setPrice(map.getPrice());
                product.setAvailable(map.getQuantity() > 0);
                product.setDescription(map.getDescription());
                productRepository.save(product);
        });
        return new ResponseEntity<>(HttpStatus.OK);
    }

    @Override
    public ResponseEntity<ProductsInfo> getAllProducts(int pageNumber, int pageSize, String sortBy, String orderBy, String keyword, String category){
        Sort sortProducts=
                orderBy.equalsIgnoreCase("asc")?
                Sort.by(sortBy).ascending():Sort.by(sortBy).descending();

        Pageable pageDetail= PageRequest.of(pageNumber,pageSize,sortProducts);

        Specification<Product> spec=Specification.where(null);
//        if(keyword!=null && !keyword.isEmpty()){
//            spec=spec.and((root,query,criteriaBuilder)->
//                    criteriaBuilder.like(criteriaBuilder.lower(root.get("productName")), "%"+keyword.toLowerCase()+"%"));
//        }

        if (keyword != null && !keyword.isEmpty()) {
            String[] words = keyword.toLowerCase().split("\\s+"); // split by space
            spec = spec.and((root, query, criteriaBuilder) -> {
                Predicate predicate = criteriaBuilder.disjunction(); // OR condition
                for (String word : words) {
                    predicate = criteriaBuilder.or(predicate,
                            criteriaBuilder.like(
                                    criteriaBuilder.lower(root.get("productName")),
                                    "%" + word + "%"
                            )
                    );
                }
                return predicate;
            });
        }


        if (category != null && !category.isEmpty()) {
            String cat = "%" + category.toLowerCase() + "%";

            spec = spec.and((root, query, cb) ->
                    cb.like(
                            cb.lower(root.get("category").get("categoryName")),
                            cat
                    )
            );
        }


        Page<Product> products=productRepository.findAll(spec,pageDetail);

        List<ProductResponse> productResponseList=products.getContent()
                .stream()
                .map(product->new ProductResponse(
                        product.getCategory().getCategoryName(),
                        product.getId(),
                        product.getProductName(),
                        product.getDescription(),
                        product.getQuantity(),
                        product.getPrice(),
                        product.getCreatedAt(),
                        product.getUpdatedAt()
                )).toList();

        ProductsInfo productsInfo=new ProductsInfo();
        productsInfo.setContent(productResponseList);
        productsInfo.setPageNumber(pageDetail.getPageNumber());
        productsInfo.setTotalElements(products.getTotalElements());
        productsInfo.setPageSize(pageDetail.getPageSize());
        productsInfo.setTotalPages(products.getTotalPages());
        productsInfo.setLastPage(products.isLast());

        return ResponseEntity.ok(productsInfo);
    }








}
