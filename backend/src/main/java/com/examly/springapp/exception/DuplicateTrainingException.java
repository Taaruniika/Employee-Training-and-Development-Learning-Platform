package com.examly.springapp.exception;

public class DuplicateTrainingException extends RuntimeException {
    public DuplicateTrainingException(String message) {
        super(message);
    }
}
