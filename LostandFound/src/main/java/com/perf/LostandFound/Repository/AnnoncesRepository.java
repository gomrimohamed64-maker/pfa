package com.perf.LostandFound.Repository;

import com.perf.LostandFound.Entite.Annonces;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface AnnoncesRepository extends JpaRepository<Annonces, Long> {
}
