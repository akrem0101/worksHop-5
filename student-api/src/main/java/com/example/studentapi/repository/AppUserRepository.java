package com.example.studentapi.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.studentapi.entity.AppUser;
import java.util.Optional;

public interface AppUserRepository extends JpaRepository<AppUser, Long> {
    Optional<AppUser> findByUsername(String username);
}
