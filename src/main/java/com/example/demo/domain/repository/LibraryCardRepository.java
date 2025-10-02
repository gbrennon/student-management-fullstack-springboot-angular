package com.example.demo.domain.repository;

import com.example.demo.domain.model.LibraryCard;

import java.util.List;
import java.util.Optional;

public interface LibraryCardRepository {
    
    List<LibraryCard> findAll();
    
    Optional<LibraryCard> findById(Integer id);
    
    Optional<LibraryCard> findByCardNumber(String cardNumber);
    
    LibraryCard save(LibraryCard libraryCard);
    
    void deleteById(Integer id);
    
    boolean existsById(Integer id);
    
    boolean existsByCardNumber(String cardNumber);
}
