package com.api.pagination_sorting_project.payload;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.RequiredArgsConstructor;
import org.antlr.v4.runtime.misc.NotNull;

@Data
@RequiredArgsConstructor
public class CategoryDTO {
    private String categoryName;
}
