package com.perf.LostandFound.service;

import com.perf.LostandFound.Entite.Annonces;
import java.util.List;
import java.util.Optional;

public interface AnnoncesService {
    Annonces ajouterAnnonce(Annonces annonces , Long adherantId);
    List<Annonces> afficherToutes();
    Optional<Annonces> afficherAnnoncesById(Long id);

    Annonces getById(Long id);
    void supprimerAnnonces(Long id);
}
