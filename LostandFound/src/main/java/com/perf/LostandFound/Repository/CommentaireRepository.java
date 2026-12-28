package com.perf.LostandFound.Repository;

import com.perf.LostandFound.Entite.Commentaire;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CommentaireRepository extends JpaRepository<Commentaire,Long> {
    List<Commentaire> findTop5ByAnnoncesIdOrderByIdDesc(Long id);
}
