package com.perf.LostandFound.service;

import com.perf.LostandFound.Entite.Adherant;

import java.util.List;
import java.util.Optional;

public interface AdherantService {
    Adherant ajouterAdherant(Adherant adherant);
    Adherant modifierAdherant(Adherant adherant);
    List<Adherant> afficherAdherant();
    void supprimerAdherant(Long id);
    Optional<Adherant> afficherAdherantById(Long id);


}
