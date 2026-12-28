package com.perf.LostandFound.Repository;

import com.perf.LostandFound.Entite.Adherant;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AdherantRepository extends JpaRepository<Adherant,Long> {
    Adherant findAdherantByEmail(String email);

    boolean existsByEmail(String email);
}
