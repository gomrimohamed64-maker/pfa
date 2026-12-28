package com.perf.LostandFound.Repository;

import com.perf.LostandFound.Entite.Admin;
import org.springframework.data.jpa.repository.JpaRepository;

public interface    AdminRepository  extends JpaRepository<Admin,Long> {

    boolean existsByEmail(String email);

    Admin findAdminByEmail(String email);
}
