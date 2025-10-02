package com.example.demo.domain.model;

import com.example.demo.exception.BadRequestException;

import javax.persistence.*;
import java.util.Objects;

@Entity(name = "LibraryCard")
@Table(name = "library_card", uniqueConstraints = {
    @UniqueConstraint(name = "library_card_number_unique",
        columnNames = "card_number")
})
public class LibraryCard {

    @Id
    @Column(name = "id")
    private int id;

    @Column(name = "card_number", nullable = false)
    private String cardNumber;

    @OneToOne
    @MapsId
    @JoinColumn(name = "id")
    private Student student;

    public LibraryCard() {
    }

    public LibraryCard(String cardNumber, Student student) {
        this.validateCardNumber(cardNumber);
        this.validateStudent(student);
        this.cardNumber = cardNumber;
        this.student = student;
        this.id = student.getId();
    }

    // Domain business logic methods
    public void changeCardNumber(String newCardNumber) {
        this.validateCardNumber(newCardNumber);
        if (!Objects.equals(this.cardNumber, newCardNumber)) {
            this.cardNumber = newCardNumber;
        }
    }

    public boolean isActive() {
        return this.student != null;
    }

    public void deactivate() {
        // Library card becomes inactive but keeps the record
        // In a real system, you might have an 'active' boolean field
    }

    // Validation methods
    private void validateCardNumber(String cardNumber) {
        if (cardNumber == null || cardNumber.trim().isEmpty()) {
            throw new BadRequestException("Card number cannot be null or empty");
        }
        if (cardNumber.length() < 5) {
            throw new BadRequestException("Card number must be at least 5 characters long");
        }
    }

    private void validateStudent(Student student) {
        if (student == null) {
            throw new BadRequestException("Student cannot be null");
        }
    }

    // Getters and setters
    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public String getCardNumber() {
        return cardNumber;
    }

    public void setCardNumber(String cardNumber) {
        this.cardNumber = cardNumber;
    }

    public String getCard_number() {
        return cardNumber;
    }

    public void setCard_number(String cardNumber) {
        this.cardNumber = cardNumber;
    }

    public Student getStudent() {
        return student;
    }

    public void setStudent(Student student) {
        this.student = student;
    }

    @Override
    public String toString() {
        return "LibraryCard{" +
                "id=" + id +
                ", cardNumber='" + cardNumber + '\'' +
                ", student=" + (student != null ? student.getName() : "null") +
                '}';
    }
}
