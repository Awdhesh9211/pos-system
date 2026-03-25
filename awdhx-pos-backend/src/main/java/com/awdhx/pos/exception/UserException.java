package com.awdhx.pos.exception;

public class UserException extends Throwable {
    public UserException(String userAlreadyExist) {
        super(userAlreadyExist);
    }
}
